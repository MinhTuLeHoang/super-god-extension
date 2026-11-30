import { getIconPath } from '@/shell/icons/icons';

interface ShellIconProps {
  name: string;
  class?: string;
}

/**
 * Renders a lightweight 24x24 stroke SVG icon from `ICON_PATHS`.
 */
export function ShellIcon(props: ShellIconProps) {
  return (
    <svg
      class={props.class ?? 'h-4 w-4'}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d={getIconPath(props.name)} />
    </svg>
  );
}
