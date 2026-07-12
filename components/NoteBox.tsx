export default function NoteBox({ heading, icon, text }: { heading: string; icon: string; text: string }) {
  return (
    <div className="p-5 rounded-xl bg-primary/5 border border-primary/20 h-full">
      <h4 className="flex items-center gap-2 font-semibold text-primary mb-2 text-sm">
        <span>{icon}</span>{heading}
      </h4>
      <p className="text-sm text-gray-300">{text}</p>
    </div>
  );
}