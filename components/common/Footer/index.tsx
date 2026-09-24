import { SocialCards } from "components/modules/SocialCards";

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="border-t border-gray-200 dark:border-gray-800 py-8 text-center md:flex md:justify-between">
        <div className="mt-6 flex justify-center space-x-8 md:mt-0">
          <SocialCards />
        </div>
      </div>
    </footer>
  );
}
