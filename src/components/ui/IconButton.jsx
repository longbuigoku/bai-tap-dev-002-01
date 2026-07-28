import { cn } from '../../lib/utils';

export const IconButton = ({ icon: Icon, onClick, title, className, ...props }) => {
  return (
    <button
      onClick={onClick}
      className={cn("btn-icon", className)}
      title={title}
      {...props}
    >
      {Icon && <Icon size={18} />}
    </button>
  );
};
