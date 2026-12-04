export function Icon({ name, prefix = '' }) {
  return <svg className="ui-icon" aria-hidden="true" width="20" height="20"><use href={prefix + '/assets/icons.svg#' + name} /></svg>;
}

