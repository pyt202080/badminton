import { Trophy } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-background py-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2 font-bold text-xl text-primary">
            <Trophy className="h-5 w-5" />
            <span>Badminturn</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Badminturn. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-primary">개인정보처리방침</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary">이용약관</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
