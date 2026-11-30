import Image from "next/image";
import { SearchX, ArrowBigLeftDashIcon } from "lucide-react";
import Link from "next/link";

const notFound: React.FC = () => {
  return (
    <main className="w-full fixed h-[100dvh] bg-white top-0 left-0 z-100 pt-25 no-scroll-page">
      <div className="w-125 max-w-[95%] mx-auto ">
        <div className="flex justify-center items-center">
          <SearchX
            width={200}
            height={200}
            className="text-primary text-center"
          />
        </div>
        <h1 className="text-lg lg:text-[3xl] font-body-lg text-center mb-2.5">
          404 Page not found.
        </h1>
        <p className="text-base lg:text-[2xl] font-body-lg text-center max-w-[90%] mx-auto mb-2.5">
          This page does not exist please check the url and try again
        </p>
        <div className="flex justify-center items-center">
          <Link
            href="/"
            className="text-white bg-primary text-base lg:text-lg py-2 px-5 rounded-sm flex items-center gap-2 font-medium"
          >
            <ArrowBigLeftDashIcon width={24} height={24} />
            Return Home
          </Link>
        </div>
      </div>
    </main>
  );
};

export default notFound;
