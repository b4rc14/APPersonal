import type { Project } from '@appersonal/shared';
const projects: Project[] = [];
//================================
// FUNCTIONS RELATED TO PROJECTS
//================================
//FUNCTION TO FIND ALL PROJECTS OF AN OWNER GIVEN A USER ID
//@param ownerId: string - the ID of the user whose projects we want to find
//returns: Project[] (empty array if the user has no projects)
export function findAllProjects(ownerId: string): Project[] {
  return projects.filter((project) => project.ownerId === ownerId);
}

//FUNCTION TO FIND A PROJECT GIVEN A PROJECT ID
//@param id: string - the ID of the project we want to find
//returns: Project if the project exists, undefined if it does not exist
export function findProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

// FUNCTION TO CREATE A PROJECT AND ASSIGN IT AN ID, ADD IT TO THE ARRAY AND RETURN IT
//@param data: { ownerId: string; name: string; color: string } - the data of the project we want to create
// returns: created Project
export function createProject(data: { ownerId: string; name: string; color: string }): Project {
  const project: Project = {
    id: `project-${crypto.randomUUID()}`,
    ...data,
  };
  projects.push(project);
  return project;
}

// FUNCTION TO UPDATE A PROJECT GIVEN A PROJECT ID AND CHANGES
//@param id: string - the ID of the project we want to update
//@param changes: { name?: string; color?: string } - the changes to apply to the project
// returns: updated Project if the project exists, undefined if it does not exist or it couldn't be updated
export function updateProject(
  id: string,
  changes: { name?: string; color?: string },
): Project | undefined {
  const index = projects.findIndex((project) => project.id === id);
  const oldProject = projects[index];
  if (!oldProject) {
    return undefined;
  }
  const updatedProject: Project = { ...oldProject, ...changes };
  projects[index] = updatedProject;
  return updatedProject;
}

// FUNCTION TO DELETE A PROJECT GIVEN A PROJECT ID
//@param id: string - the ID of the project we want to delete
// returns: true if the project was deleted, false if it does not exist or it couldn't be deleted
export function deleteProject(id: string): boolean {
  const index = projects.findIndex((project) => project.id === id);
  if (index === -1) {
    return false;
  }
  projects.splice(index, 1);
  return true;
}
