// Coloured label for a status: AVAILABLE, PENDING, ADOPTED, APPROVED, REJECTED
export default function StatusBadge(props) {
  const colours = {
    AVAILABLE: 'text-bg-success',
    APPROVED: 'text-bg-success',
    PENDING: 'text-bg-warning',
    ADOPTED: 'text-bg-secondary',
    REJECTED: 'text-bg-danger',
  };
  return <span className={'badge ' + colours[props.status]}>{props.status}</span>
}
