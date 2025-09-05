import { BlazeInput } from '@/components/blaze-input';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-2xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl font-headline">
          BlazeInput
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          An interactive text area component with a fiery, animated border.
          <br />
          Click into the input field to ignite the animation.
        </p>
        <div className="mt-12 flex flex-col gap-4">
          <BlazeInput placeholder="Your prompt ignites here..." />
          <BlazeInput placeholder="And here as well..." />
        </div>
      </div>
    </main>
  );
}
