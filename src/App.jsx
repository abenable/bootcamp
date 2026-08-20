import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// EDIT ME: replace with your own projects
const projects = [
  {
    name: "Project One",
    description: "One or two sentences describing what it does.",
    tags: ["React", "Vite"],
    url: "#",
  },
  {
    name: "Project Two",
    description: "One or two sentences describing what it does.",
    tags: ["Node.js", "SQLite"],
    url: "#",
  },
  {
    name: "Project Three",
    description: "One or two sentences describing what it does.",
    tags: ["Python"],
    url: "#",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          {/* EDIT ME: your name */}
          <a href="#top" className="font-semibold">
            Your Name
          </a>
          <nav className="flex gap-5 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground">About</a>
            <a href="#projects" className="hover:text-foreground">Projects</a>
            <a href="#contact" className="hover:text-foreground">Contact</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6">
        <section id="top" className="py-20">
          {/* EDIT ME: headline + one-line pitch */}
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Hi, I'm Your Name.
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            I build things with code. This is my portfolio.
          </p>
        </section>

        <Separator />

        <section id="about" className="py-14">
          <h2 className="mb-4 text-2xl font-semibold">About</h2>
          {/* EDIT ME: a short paragraph about you */}
          <p className="max-w-prose text-muted-foreground">
            Write two or three sentences about who you are, what you're
            learning or working on, and what you're looking for.
          </p>
        </section>

        <Separator />

        <section id="projects" className="py-14">
          <h2 className="mb-4 text-2xl font-semibold">Projects</h2>
          {/* EDIT ME: replace these three cards with your own projects */}
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((project) => (
              <Card key={project.name}>
                <CardHeader>
                  <CardTitle>{project.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  <p className="text-muted-foreground">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    render={<a href={project.url} target="_blank" rel="noopener" />}
                    variant="outline"
                    size="sm"
                    className="self-start"
                  >
                    View project
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        <section id="contact" className="py-14">
          <h2 className="mb-4 text-2xl font-semibold">Contact</h2>
          {/* EDIT ME: your real links */}
          <div className="flex flex-wrap gap-3">
            <Button render={<a href="mailto:you@example.com" />}>Email</Button>
            <Button
              render={
                <a href="https://github.com/your-username" target="_blank" rel="noopener" />
              }
              variant="outline"
            >
              GitHub
            </Button>
            <Button
              render={
                <a href="https://linkedin.com/in/your-username" target="_blank" rel="noopener" />
              }
              variant="outline"
            >
              LinkedIn
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t py-6">
        <div className="mx-auto max-w-3xl px-6 text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Your Name
        </div>
      </footer>
    </div>
  );
}

export default App;
