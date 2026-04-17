import { GetServerSideProps } from "next";
import ProjectDetailView from "@/components/Project-[name]";
import { Project } from "@/types/project";
import projects from "@/utils/projects";
import { slugifyProjectName } from "@/utils/projectSlug";

type ProjectDetailsPageProps = {
  project: Project | null;
};

export const getServerSideProps: GetServerSideProps<ProjectDetailsPageProps> = async (
  context
) => {
  const routeName = String(context.params?.name ?? "");
  const projectList = projects as Project[];

  const project =
    projectList.find(
      (item) => (item.slug ?? slugifyProjectName(item.name)) === routeName
    ) ?? null;

  if (!project) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      project,
    },
  };
};

export default function ProjectDetailsPage({ project }: ProjectDetailsPageProps) {
  if (!project) {
    return null;
  }

  return <ProjectDetailView project={project} />;
}
