interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
}

export function EmptyState({ icon, title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center mt-20 bg-stone-50 p-10 rounded-md shadow border">
      {icon}
      <h2 className="text-xl font-semibold text-gray-500 mt-4">{title}</h2>
      {description && (
        <p className="mt-2 text-center text-gray-400 max-w-sm">{description}</p>
      )}
    </div>
  );
}
