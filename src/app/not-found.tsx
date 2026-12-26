import { ButtonLink, PageTitle } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageTitle intro="Cette page n'existe pas ou n'est plus disponible.">Page introuvable</PageTitle>
      <ButtonLink href="/">Retour à l&apos;accueil</ButtonLink>
    </>
  );
}
