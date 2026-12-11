import Image from "next/image";
import Link from "next/link";
import appBrand from "../../../public/brand/app-brand.svg";

export default function BrandLink() {
  return (
    <Link href="/" aria-label="Creative Universe">
      <Image src={appBrand} width={32} height={32} alt="" className="block size-8" unoptimized />
    </Link>
  );
}
