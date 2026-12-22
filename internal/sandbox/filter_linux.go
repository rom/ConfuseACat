//go:build linux && (amd64 || arm64)

package sandbox

import "golang.org/x/sys/unix"

// Offsets into struct seccomp_data; both architectures are little endian.
const (
	offNr   = 0
	offArch = 4
	offArgs = 16
)

func arg(i int) uint32 { return uint32(offArgs + 8*i) }

func stmt(code uint16, k uint32) unix.SockFilter { return unix.SockFilter{Code: code, K: k} }
func load(off uint32) unix.SockFilter            { return stmt(unix.BPF_LD|unix.BPF_W|unix.BPF_ABS, off) }
func ret(v uint32) unix.SockFilter               { return stmt(unix.BPF_RET|unix.BPF_K, v) }
func jump(op uint16, k uint32, t, f uint8) unix.SockFilter {
	return unix.SockFilter{Code: unix.BPF_JMP | op | unix.BPF_K, Jt: t, Jf: f, K: k}
}

const (
	allow = unix.SECCOMP_RET_ALLOW
	kill  = unix.SECCOMP_RET_KILL_PROCESS
	deny  = unix.SECCOMP_RET_ERRNO | uint32(unix.EPERM)
	nosys = unix.SECCOMP_RET_ERRNO | uint32(unix.ENOSYS)
)

// allowed is what a Go HTTP server uses once its socket is listening.
var allowed = append([]uint32{
	unix.SYS_READ, unix.SYS_WRITE, unix.SYS_READV, unix.SYS_WRITEV, unix.SYS_PREAD64, unix.SYS_CLOSE, unix.SYS_FSTAT, unix.SYS_LSEEK,
	unix.SYS_ACCEPT4, unix.SYS_GETSOCKNAME, unix.SYS_GETPEERNAME, unix.SYS_SETSOCKOPT, unix.SYS_GETSOCKOPT, unix.SYS_SHUTDOWN,
	unix.SYS_SENDTO, unix.SYS_RECVFROM, unix.SYS_SENDMSG, unix.SYS_RECVMSG,
	unix.SYS_EPOLL_CTL, unix.SYS_EPOLL_PWAIT, unix.SYS_EVENTFD2, unix.SYS_FCNTL,
	unix.SYS_MUNMAP, unix.SYS_MADVISE, unix.SYS_BRK,
	unix.SYS_FUTEX, unix.SYS_NANOSLEEP, unix.SYS_CLOCK_NANOSLEEP, unix.SYS_CLOCK_GETTIME, unix.SYS_GETTIMEOFDAY, unix.SYS_SCHED_YIELD, unix.SYS_SCHED_GETAFFINITY, unix.SYS_MEMBARRIER,
	unix.SYS_RT_SIGACTION, unix.SYS_RT_SIGPROCMASK, unix.SYS_RT_SIGRETURN, unix.SYS_SIGALTSTACK, unix.SYS_RESTART_SYSCALL,
	unix.SYS_GETPID, unix.SYS_GETTID, unix.SYS_GETRANDOM, unix.SYS_RSEQ, unix.SYS_SET_ROBUST_LIST,
	unix.SYS_EXIT, unix.SYS_EXIT_GROUP,
}, archAllowed...)

// fatal calls have no innocent explanation: the process is killed on the spot
// instead of being told "permission denied".
var fatal = []uint32{
	unix.SYS_EXECVE, unix.SYS_EXECVEAT, unix.SYS_PTRACE, unix.SYS_PROCESS_VM_READV, unix.SYS_PROCESS_VM_WRITEV,
	unix.SYS_BPF, unix.SYS_IO_URING_SETUP, unix.SYS_USERFAULTFD, unix.SYS_PERF_EVENT_OPEN, unix.SYS_KEYCTL, unix.SYS_ADD_KEY, unix.SYS_REQUEST_KEY,
	unix.SYS_MOUNT, unix.SYS_MOVE_MOUNT, unix.SYS_FSOPEN, unix.SYS_PIVOT_ROOT, unix.SYS_CHROOT, unix.SYS_UNSHARE, unix.SYS_SETNS,
	unix.SYS_INIT_MODULE, unix.SYS_FINIT_MODULE, unix.SYS_DELETE_MODULE, unix.SYS_KEXEC_LOAD, unix.SYS_REBOOT,
	unix.SYS_SETUID, unix.SYS_SETGID, unix.SYS_SETRESUID, unix.SYS_SETRESGID, unix.SYS_MEMFD_CREATE, unix.SYS_PERSONALITY,
}

// filter builds the BPF program and says how many system calls it lets through.
func filter(pid uint32) ([]unix.SockFilter, int) {
	const jeq, jset, jge = unix.BPF_JEQ, unix.BPF_JSET, unix.BPF_JGE
	p := []unix.SockFilter{
		load(offArch), jump(jeq, auditArch, 1, 0), ret(kill),
		load(offNr), jump(jge, 0x40000000, 0, 1), ret(kill), // the x32 ABI
	}
	for _, nr := range allowed {
		p = append(p, jump(jeq, nr, 0, 1), ret(allow))
	}
	// Memory may be mapped and re-protected, but never as executable.
	for _, nr := range []uint32{unix.SYS_MMAP, unix.SYS_MPROTECT} {
		p = append(p, jump(jeq, nr, 0, 4), load(arg(2)), jump(jset, unix.PROT_EXEC, 0, 1), ret(deny), ret(allow))
	}
	// New threads yes, new processes and namespaces no. clone3 hides its flags
	// behind a pointer, so callers are sent back to clone.
	p = append(p, jump(jeq, unix.SYS_CLONE, 0, 4), load(arg(0)), jump(jset, unix.CLONE_THREAD, 0, 1), ret(allow), ret(deny))
	p = append(p, jump(jeq, unix.SYS_CLONE3, 0, 1), ret(nosys))
	// The scheduler interrupts its own threads. Signals to anyone else stop here.
	p = append(p, jump(jeq, unix.SYS_TGKILL, 0, 4), load(arg(0)), jump(jeq, pid, 0, 1), ret(allow), ret(deny))
	for _, nr := range fatal {
		p = append(p, jump(jeq, nr, 0, 1), ret(kill))
	}
	return append(p, ret(deny)), len(allowed) + 4
}
