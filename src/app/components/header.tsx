import Button from "./button";

export default function Header() {
  return (
    <div className="flex justify-between items-start h-18 gap-4 text-foreground px-4">
      <Button label="Vishal-R-Dot-Dev" href="/" />
      <div className="flex flex-row gap-4">
        <Button label="Articles" href="/article" />
        <Button label="Github" href="https://github.com/vishal206" />
        <Button
          label="LinkedIn"
          href="https://www.linkedin.com/in/vishal-r-profile"
        />
        <Button label="RSS" href="https://github.com/vishal206" />
      </div>
    </div>
  );
}
