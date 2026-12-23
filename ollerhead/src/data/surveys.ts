export const affiliations = [
  'COR', 'ACLS', 'NAPEG',
  'NWT & Nunavut Construction Association',
  'NWT & Nunavut Chamber of Mines',
  'Professional Surveyors of Canada',
  'Yellowknife Chamber of Commerce',
];

function service(slug: string, name: string, description: string, icon: string) {
  return { name, description, icon, href: 'https://ollerhead.ca/services/' + slug + '/' };
}

export const lidar = service('lidar-scanning', 'Lidar Scanning',
  'Dense 3D point clouds of sites and structures.', 'M5 6h.1M11 3h.1M18 6h.1M3 12h.1M10 10h.1M16 13h.1M21 10h.1M6 18h.1M13 20h.1M20 18h.1');

export const groups = [
  {
    id: 'property',
    heading: 'Buying, selling or building on property',
    audience: 'Homeowners, realtors, lawyers, lenders',
    services: [
      service('real-property-reports', 'Real Property Reports', 'Show buildings and boundaries for a sale or mortgage.', 'M3 11 12 3l9 8M5 10v11h14V10M10 21v-7h4v7'),
      service('property-boundary-surveys', 'Property Boundary Surveys', 'Locate and re-establish legal property corners.', 'M5 5h14v14H5zM2 5h6M5 2v6m11 11h6m-3-3v6'),
      service('subdivision-surveys', 'Subdivision Surveys', 'Create new parcels and register the plan.', 'M3 3h18v18H3zM3 12h18M12 3v18'),
      service('condominium-surveys', 'Condominium Surveys', 'Define units and common property for registration.', 'M5 21V3h10v18M15 9h5v12M3 21h19M8 7h4M8 11h4M8 15h4'),
    ],
    industry: 'Real Estate & Legal',
    summary: 'Real Property Reports and boundary surveys on tight closing dates.',
    action: 'Real estate & legal surveys',
    photo: 'Yellowknife street',
    tone: 'navy',
  },
  {
    id: 'mining',
    heading: 'Staking and developing mineral claims',
    audience: 'Mining and exploration companies',
    services: [
      service('mineral-lease-surveys-claim-staking', 'Mineral Lease Surveys & Claim Staking', 'Stake claims and survey leases to federal standards.', 'M5 22V3l14 4-14 5'),
      service('control-networks-deformation-monitoring', 'Control Networks & Deformation Monitoring', 'Precise control and movement tracking for sites.', 'M12 4a8 8 0 1 1 0 16 8 8 0 1 1 0-16M2 12h20M12 2v20'),
      service('bathymetric-surveys', 'Bathymetric Surveys', 'Map lake and river beds for access and design.', 'M2 9q3-4 7 0t7 0q3-4 6 0M2 15q3-4 7 0t7 0q3-4 6 0'),
    ],
    industry: 'Mining & Exploration',
    summary: 'Claim staking and lease surveys across the Slave Geological Province.',
    action: 'Mining & exploration surveys',
    photo: 'Claim post on tundra',
    tone: 'blue',
  },
  {
    id: 'construction',
    heading: 'Designing and building infrastructure',
    audience: 'Contractors, engineers, developers',
    services: [
      service('construction-surveys', 'Construction Surveys', 'Layout and as-builts from footings to finish.', 'M4 3v18h17M9 16l9-10M14 6h4v4'),
      service('topographic-surveys', 'Topographic Surveys', 'Ground surfaces and features for design.', 'M2 18 9 7l4 6 3-4 6 9H2Z'),
      service('acad-drafting', 'CAD Drafting', 'Clean drawings and surfaces from field data.', 'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4'),
      service('ground-penetrating-radar-gpr', 'Ground Penetrating Radar', 'Locate buried utilities and ground conditions.', 'M2 6h20M5 10q7 10 14 0M8 9q4 5 8 0M12 15v6'),
      service('void-scanning', 'Void Scanning', 'Measure underground voids and stopes safely.', 'M2 12a10 7 0 1 0 20 0 10 7 0 1 0-20 0M8 12a4 3 0 1 0 8 0 4 3 0 1 0-8 0'),
    ],
    industry: 'Construction & Engineering',
    summary: 'Layout, topo, lidar and drone data for design and build.',
    action: 'Construction & engineering surveys',
    photo: 'Crew with total station',
    tone: 'slate',
  },
  {
    id: 'community',
    heading: 'Mapping land and boundaries at scale',
    audience: 'Indigenous governments, municipalities',
    services: [
      service('land-claim-indian-reserves-surveys', 'Land Claim & Indian Reserves Surveys', 'Boundary surveys for settlement and reserve lands.', 'M2 5 9 2l6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17'),
      service('remotely-piloted-aircraft-system-uav', 'RPAS / UAV', 'Drone imagery and mapping over large areas.', 'M9 9h6v6H9zM3 3l6 6m6 6 6 6M3 21l6-6m6-6 6-6M2 5l3-3m14 0 3 3M2 19l3 3m14 0 3-3'),
      lidar,
    ],
    industry: 'Indigenous Governments & Municipalities',
    summary: 'Land claim, reserve and community boundary surveys.',
    action: 'Government & community surveys',
    photo: 'Boundary monument',
    tone: 'teal',
  },
] as const;

// The supplied design identifies locations and service types only.
// Replace these descriptions with client-approved project outcomes before release.
export const projects = [
  { tag: 'Mineral lease · Kitikmeot, NU', title: 'Mineral lease survey', description: 'Claim staking and lease boundary surveying.', tone: 'blue' },
  { tag: 'Lidar · Yellowknife, NT', title: 'Lidar scanning', description: '3D point cloud mapping of site features.', tone: 'navy' },
  { tag: 'Subdivision · South Slave, NT', title: 'Subdivision survey', description: 'Parcel boundaries and subdivision plans.', tone: 'teal' },
] as const;
