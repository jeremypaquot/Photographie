import { ThemePanels } from "@/components/theme-panels";
import { getPhotos } from "@/lib/photos";
import { themes } from "@/lib/themes";

export default async function Home() {
  const photos = await getPhotos();
  return <><div className="sr-only"><h1>Jérémy Paquot Photographie</h1><p>Photographe passionné en Côte-d’Or, Bourgogne.</p></div><ThemePanels themes={themes} photos={photos} /></>;
}
