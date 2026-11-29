const trainerData = [
  {
    UID: "001",
    TrainerName: "Jhon Doe",
    Email: "jhondoe@gmail.com",
    AssignedGym: "Gym A",
    Status: "Active",
    TotalTrainees: 3,
    trainee: [
      {
        name: "Alex Kim",
        email: "alexkim@example.com",
        assignedDate: "Jan 15, 2025",
      },
      {
        name: "Chris Miller",
        email: "chrismiller@example.com",
        assignedDate: "Feb 1, 2025",
      },
      {
        name: "Tina Lee",
        email: "tinalee@example.com",
        assignedDate: "Jan 25, 2025",
      },
    ],
  },
  {
    UID: "002",
    TrainerName: "Alice Smith",
    Email: "alicesmith@gmail.com",
    AssignedGym: "Gym B",
    Status: "Inactive",
    TotalTrainees: 3,
    trainee: [
      {
        name: "Samantha Brown",
        email: "samanthabrown@example.com",
        assignedDate: "Feb 20, 2025",
      },
      {
        name: "Tom Harris",
        email: "tomharris@example.com",
        assignedDate: "Mar 5, 2025",
      },
      {
        name: "Linda Green",
        email: "lindagreen@example.com",
        assignedDate: "Feb 28, 2025",
      },
    ],
  },
  {
    UID: "003",
    TrainerName: "Bob Johnson",
    Email: "bjohnson@gmail.com",
    AssignedGym: "Gym C",
    Status: "Active",
    TotalTrainees: 3,
    trainee: [
      {
        name: "Johnathan Cole",
        email: "johnathancole@example.com",
        assignedDate: "Mar 15, 2025",
      },
      {
        name: "Rebecca White",
        email: "rebeccawhite@example.com",
        assignedDate: "Apr 10, 2025",
      },
      {
        name: "James Black",
        email: "jamesblack@example.com",
        assignedDate: "Apr 5, 2025",
      },
    ],
  },
  {
    UID: "004",
    TrainerName: "Emma Davis",
    Email: "emmadavis@gmail.com",
    AssignedGym: "Gym D",
    Status: "Inactive",
    TotalTrainees: 3,
    trainee: [
      {
        name: "Mia Thompson",
        email: "miathompson@example.com",
        assignedDate: "May 1, 2025",
      },
      {
        name: "Kevin Harris",
        email: "kevinharris@example.com",
        assignedDate: "May 10, 2025",
      },
      {
        name: "Rachel Adams",
        email: "racheladams@example.com",
        assignedDate: "May 20, 2025",
      },
    ],
  },
  {
    UID: "005",
    TrainerName: "Michael Brown",
    Email: "mbrown@gmail.com",
    AssignedGym: "Gym E",
    Status: "Inactive",
    TotalTrainees: 3,
    trainee: [
      {
        name: "Lilly James",
        email: "lillyjames@example.com",
        assignedDate: "Jun 5, 2025",
      },
      {
        name: "Oliver Moore",
        email: "olivermoore@example.com",
        assignedDate: "Jun 10, 2025",
      },
      {
        name: "Ava Clark",
        email: "avaclark@example.com",
        assignedDate: "Jun 15, 2025",
      },
    ],
  },
  {
    UID: "006",
    TrainerName: "Olivia Wilson",
    Email: "owlison@gmail.com",
    AssignedGym: "Gym F",
    Status: "Active",
    TotalTrainees: 3,
    trainee: [
      {
        name: "Nina Stewart",
        email: "ninastewart@example.com",
        assignedDate: "Jun 20, 2025",
      },
      {
        name: "Grace Carter",
        email: "gracecarter@example.com",
        assignedDate: "Jul 1, 2025",
      },
      {
        name: "Daniel King",
        email: "danielking@example.com",
        assignedDate: "Jun 25, 2025",
      },
    ],
  },
  {
    UID: "007",
    TrainerName: "William Martinez",
    Email: "wmartinez@gmail.com",
    AssignedGym: "Gym G",
    Status: "Inactive",
    TotalTrainees: 3,
    trainee: [
      {
        name: "Sophia Collins",
        email: "sophiacollins@example.com",
        assignedDate: "Jul 30, 2025",
      },
      {
        name: "Joshua Scott",
        email: "joshuascott@example.com",
        assignedDate: "Aug 1, 2025",
      },
      {
        name: "Zoe Harris",
        email: "zoeharris@example.com",
        assignedDate: "Aug 5, 2025",
      },
    ],
  },
  {
    UID: "008",
    TrainerName: "Sophia Garcia",
    Email: "sophiagarcia@gmail.com",
    AssignedGym: "Gym H",
    Status: "Active",
    TotalTrainees: 3,
    trainee: [
      {
        name: "Ethan Walker",
        email: "ethanwalker@example.com",
        assignedDate: "Sep 1, 2025",
      },
      {
        name: "David Cooper",
        email: "davidcooper@example.com",
        assignedDate: "Sep 10, 2025",
      },
      {
        name: "Lily Turner",
        email: "lilyturner@example.com",
        assignedDate: "Sep 5, 2025",
      },
    ],
  },
  {
    UID: "009",
    TrainerName: "Henry Lopez",
    Email: "hlopez@gmail.com",
    AssignedGym: "Gym I",
    Status: "Inactive",
    TotalTrainees: 3,
    trainee: [
      {
        name: "Sarah White",
        email: "sarahwhite@example.com",
        assignedDate: "Oct 1, 2025",
      },
      {
        name: "Megan Davis",
        email: "megandavis@example.com",
        assignedDate: "Oct 10, 2025",
      },
      {
        name: "Daniel Thompson",
        email: "danielthompson@example.com",
        assignedDate: "Oct 5, 2025",
      },
    ],
  },
  {
    UID: "010",
    TrainerName: "Isabella Adams",
    Email: "iadams@gmail.com",
    AssignedGym: "Gym J",
    Status: "Active",
    TotalTrainees: 3,
    trainee: [
      {
        name: "Emily Brown",
        email: "emilybrown@example.com",
        assignedDate: "Nov 1, 2025",
      },
      {
        name: "Grace Allen",
        email: "graceallen@example.com",
        assignedDate: "Nov 10, 2025",
      },
      {
        name: "Olivia Nelson",
        email: "olivianelson@example.com",
        assignedDate: "Nov 15, 2025",
      },
    ],
  },
  {
    UID: "011",
    TrainerName: "Ethan Thomas",
    Email: "ethanthomas@gmail.com",
    AssignedGym: "Gym K",
    Status: "Active",
    TotalTrainees: 3,
    trainee: [
      {
        name: "Charlotte Taylor",
        email: "charlottetaylor@example.com",
        assignedDate: "Dec 10, 2025",
      },
      {
        name: "James Wilson",
        email: "jameswilson@example.com",
        assignedDate: "Dec 15, 2025",
      },
      {
        name: "Henry Adams",
        email: "henryadams@example.com",
        assignedDate: "Dec 20, 2025",
      },
    ],
  },
  {
    UID: "012",
    TrainerName: "Mia Brown",
    Email: "miabrown@gmail.com",
    AssignedGym: "Gym L",
    Status: "Inactive",
    TotalTrainees: 3,
    trainee: [
      {
        name: "Sophia White",
        email: "sophiawhite@example.com",
        assignedDate: "Dec 28, 2025",
      },
      {
        name: "Lucas Davis",
        email: "lucasdavis@example.com",
        assignedDate: "Jan 1, 2026",
      },
      {
        name: "Jacob Clark",
        email: "jacobclark@example.com",
        assignedDate: "Jan 3, 2026",
      },
    ],
  },
  {
    UID: "013",
    TrainerName: "Elliot Moore",
    Email: "elliotmoore@gmail.com",
    AssignedGym: "Gym M",
    Status: "Active",
    TotalTrainees: 3,
    trainee: [
      {
        name: "William Davis",
        email: "williamdavis@example.com",
        assignedDate: "Feb 1, 2026",
      },
      {
        name: "Emily Brown",
        email: "emilybrown@example.com",
        assignedDate: "Feb 10, 2026",
      },
      {
        name: "Henry Martin",
        email: "henrymartin@example.com",
        assignedDate: "Feb 12, 2026",
      },
    ],
  },
  {
    UID: "014",
    TrainerName: "Rachel Wilson",
    Email: "rachelwilson@gmail.com",
    AssignedGym: "Gym N",
    Status: "Inactive",
    TotalTrainees: 3,
    trainee: [
      {
        name: "Jack Taylor",
        email: "jacktaylor@example.com",
        assignedDate: "Mar 1, 2026",
      },
      {
        name: "Sophia Brown",
        email: "sophiabrown@example.com",
        assignedDate: "Mar 3, 2026",
      },
      {
        name: "Daniel Green",
        email: "danielgreen@example.com",
        assignedDate: "Mar 4, 2026",
      },
    ],
  },
  {
    UID: "015",
    TrainerName: "Max Thomas",
    Email: "maxthomas@gmail.com",
    AssignedGym: "Gym O",
    Status: "Active",
    TotalTrainees: 3,
    trainee: [
      {
        name: "Lucas Green",
        email: "lucasgreen@example.com",
        assignedDate: "Apr 1, 2026",
      },
      {
        name: "Megan Black",
        email: "meganblack@example.com",
        assignedDate: "Apr 3, 2026",
      },
      {
        name: "Rebecca Blue",
        email: "rebeccablue@example.com",
        assignedDate: "Apr 5, 2026",
      },
    ],
  },
  {
    UID: "016",
    TrainerName: "Sophia Gray",
    Email: "sophiagray@gmail.com",
    AssignedGym: "Gym P",
    Status: "Inactive",
    TotalTrainees: 3,
    trainee: [
      {
        name: "Hannah Taylor",
        email: "hannahtaylor@example.com",
        assignedDate: "May 5, 2026",
      },
      {
        name: "Sophia Martin",
        email: "sophiamartin@example.com",
        assignedDate: "May 10, 2026",
      },
      {
        name: "Oliver Smith",
        email: "oliversmith@example.com",
        assignedDate: "May 12, 2026",
      },
    ],
  },
  {
    UID: "017",
    TrainerName: "Henry White",
    Email: "henrywhite@gmail.com",
    AssignedGym: "Gym Q",
    Status: "Active",
    TotalTrainees: 3,
    trainee: [
      {
        name: "Lily Brown",
        email: "lilybrown@example.com",
        assignedDate: "Jun 2, 2026",
      },
      {
        name: "Tom Green",
        email: "tomgreen@example.com",
        assignedDate: "Jun 3, 2026",
      },
      {
        name: "Rachel Black",
        email: "rachelblack@example.com",
        assignedDate: "Jun 5, 2026",
      },
    ],
  },
];

export default trainerData;
