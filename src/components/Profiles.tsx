import { Icon } from './ui/Icon';

export const email = 'abhijeetsp21@gmail.com';
export const resume = '/Abhijeet_Pachpute_Resume.pdf';
const profiles = [
  ['github', 'GitHub', 'https://github.com/AbhijeetP21'],
  ['linkedin', 'LinkedIn', 'https://linkedin.com/in/abhijeet-pachpute/'],
  ['scholar', 'Google Scholar', 'https://scholar.google.com/citations?user=1aG6rS8AAAAJ&hl=en'],
] as const;

export function Profiles({ compact = false }) {
  return (
    <ul className="profiles">
      {profiles.map(([icon, name, href]) => (
        <li key={name}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
            <Icon name={icon} size={compact ? 20 : 17} />
            {!compact && name}
          </a>
        </li>
      ))}
      {compact && (
        <li>
          <a href={'mailto:' + email} aria-label="Email" title="Email">
            <Icon name="mail" size={21} />
          </a>
        </li>
      )}
    </ul>
  );
}
