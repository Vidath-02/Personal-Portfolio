import TerminalWindow from "@/components/ui/TerminalWindow";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-background">
      <div className="max-w-lg w-full">
        <TerminalWindow title="vidath@portfolio: ~ — error">
          <div className="space-y-2 font-mono">
            <div className="text-accent-red">
              $ cd /requested-page
            </div>
            <div className="text-accent-red">
              bash: cd: /requested-page: No such file or directory
            </div>
            <div className="text-comment-gray mt-4">
              Error 404: The page you are looking for does not exist.
            </div>
            <div className="mt-4">
              <a
                href="/"
                className="text-matrix-green hover:underline"
              >
                $ cd ~ <span className="text-comment-gray">(go home)</span>
              </a>
            </div>
          </div>
        </TerminalWindow>
      </div>
    </div>
  );
}
