
import { faUsers, faServer, faCompass, faShieldAlt } from "@fortawesome/free-solid-svg-icons";

export type NavItem = {
  label: string,
  icon: any
}

export const NavItems: NavItem[] = [
  {
    label: 'Nodes',
    icon: faServer,
  },
  {
    label: 'Validators',
    icon: faUsers
  },
  {
    label: 'Explorer',
    icon: faCompass,
  },
  {
    label: 'Attestation',
    icon: faShieldAlt,
  },
];