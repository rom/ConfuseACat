#!/bin/sh
# Builds and loads the SELinux module. Needs selinux-policy-devel and root.
set -eu
cd "$(dirname "$0")"
make -f /usr/share/selinux/devel/Makefile confuseacat.pp
semodule -i confuseacat.pp
semanage port -a -t confuseacat_port_t -p tcp 8080 2>/dev/null || semanage port -m -t confuseacat_port_t -p tcp 8080
restorecon -v /usr/local/bin/confuseacat
echo "Restart with: systemctl restart confuseacat.socket confuseacat.service"
