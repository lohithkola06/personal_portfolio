export type Profile = {
  name: string;
  callsign: string;
  role: string;
  location: string;
  taglines: string[];
  bio: string;
};

export type SkillGroup = {
  group: string;
  items: string[];
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  blurb: string;
  tags: string[];
  coord: string;
};

export type ProjectLink = {
  label: string;
  href: string | null;
};

export type Project = {
  name: string;
  label: string;
  desc: string;
  tags: string[];
  links: ProjectLink[];
  classified?: boolean;
};

export type OtherProject = {
  name: string;
  desc: string;
  href: string;
};

export type NavItem = {
  id: string;
  code: string;
  label: string;
  title: string;
};
