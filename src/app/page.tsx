export default function Home() {
  return (
    <div className="flex h-full flex-1 flex-col items-center justify-center text-center text-base leading-6 text-neutral-500">
      <p>
        Mount point: <span className="font-mono">#microfrontend-root</span>
      </p>
      <p>
        Active module: <span className="font-mono">dashboard</span>
      </p>
    </div>
  );
}
