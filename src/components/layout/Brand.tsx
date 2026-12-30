import Image from "next/image";
import { Link } from "@/i18n/navigation";

export function Brand() {
  return (
    <Link href="/" className="brand">
      <Image src="/mark.svg" alt="" width={38} height={38} />
      <span>Tuukka<span className="brand-end">.dev</span></span>
    </Link>
  );
}
