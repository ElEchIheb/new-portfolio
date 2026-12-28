import { HomePage } from "@/components/HomePage";
import { dictionaries } from "@/content";

export default function Page() {
  return <HomePage dict={dictionaries.en} />;
}
