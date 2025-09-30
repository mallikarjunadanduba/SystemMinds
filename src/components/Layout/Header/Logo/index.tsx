import { getImagePrefix } from "@/utils/utils";
import Image from "next/image";
import Link from "next/link";

const Logo: React.FC = () => {
  return (
    <Link href="/">
      <Image
        src={`${getImagePrefix()}images/logo/logo.png`}
        alt="logo"
        width={400}
        height={120}
        className="w-32 sm:w-36 md:w-36 lg:w-44 xl:w-52 h-auto"
        sizes="(min-width:1280px) 13rem, (min-width:1024px) 11rem, (min-width:768px) 9rem, (min-width:640px) 9rem, 8rem"
        style={{ height: "auto" }}
        priority
        quality={100}
      />
    </Link>
  );
};

export default Logo;
