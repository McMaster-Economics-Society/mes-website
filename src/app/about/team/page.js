import Image from "next/image";
import styles from "./MeetOurTeamPage.module.css";
import Head from "next/head";
const TeamMember = ({ name, position, background, avatar }) => (
  <div className={styles.teamMember}>
    <div className={styles.avatarContainer}>
      {avatar ? (
        <Image
          src={avatar}
          alt={name}
          width={120}
          height={120}
          className={styles.avatar}
        />
      ) : (
        // No photo yet: show their initials until a headshot/avatar is added
        <div className={styles.initialsAvatar} aria-hidden="true">
          {name
            .split(" ")
            .filter(Boolean)
            .map((part) => part[0])
            .filter((_, i, arr) => i === 0 || i === arr.length - 1)
            .join("")}
        </div>
      )}
    </div>
    <h3 className={styles.position}>{position}</h3>
    <h4 className={styles.name}>{name}</h4>
    <p className={styles.background}>{background}</p>
  </div>
);

const TeamSection = ({ title, members }) => (
  <div className={styles.teamSection}>
    <h2 className={styles.sectionTitle}>{title}</h2>
    <div className={styles.membersContainer}>
      {members.map((member, index) => (
        <TeamMember key={index} {...member} />
      ))}
    </div>
  </div>
);

export default function TeamPage() {
  const executiveLeadership = [
    {
      name: "Laraib Saleem",
      position: "Co-president",
      background: "Honours Economics Co-op",
      avatar: "/team-avatars/LaraibS.jpg",
    },
    {
      name: "Izehinosen Iyamabo",
      position: "Co-president",
      background: "Honours Economics Co-op",
      avatar: "/team-avatars/IzzyI.jpg",
    },
    {
      name: "Seoa Mo",
      position: "VP of Academics",
      background: "Honours Political Science, Minor in Economics",
      avatar: "/team-avatars/2026/SeoaM.jpg",
    },
    {
      name: "Sidra Anjum",
      position: "VP of Communications",
      background: "Honours Economics & Environment and Society, Minor in Finance",
      avatar: "/team-avatars/2026/SidraA.jpg",
    },
    {
      name: "Chloe Wentzell",
      position: "VP of Operations",
      background: "Honours Economics Specialist, Minor in English & Cultural Studies",
      avatar: "/team-avatars/2026/ChloeW.jpg",
    },
  ];

  const academicTeam = [
    {
      name: "Kolsen Shunk",
      position: "Academic Executive",
      background: "Honours Economics",
      avatar: "/team-avatars/2026/KolsenS.jpg",
    },
    {
      name: "Nathan Lahey",
      position: "Academic Executive",
      background: "Honours Economics",
      avatar: "/team-avatars/NathanL.jpg",
    },
  ];

  const marketingTeam = [
    {
      name: "Rebecca Adiyiah",
      position: "Director of Marketing",
      background: "Honours Economics Co-op, Minor in Finance",
      avatar: "/team-avatars/RebeccaA.jpg",
    },
    {
      name: "Ethan Edwards",
      position: "Creative Director",
      background: "Honours Economics Co-op, Minor in Finance & Political Science",
      avatar: "/team-avatars/EthanE.png",
    },
    {
      name: "Alesha Shan",
      position: "Marketing Executive",
      background: "Honours Economics",
      avatar: "/team-avatars/2026/AleshaS.jpg",
    },
    {
      name: "Beny Fernando",
      position: "Marketing Executive",
      background: "Honours Commerce, Finance",
      avatar: "/team-avatars/2026/BenyF.jpg",
    },
    {
      name: "Krystal Bui",
      position: "Marketing Executive",
      background: "Honours Economics Co-op, Minor in Law",
      avatar: "/team-avatars/KrystalB.jpg",
    },
    {
      name: "Mohammad Shafi Asif",
      position: "Marketing Executive",
      background: "Commerce",
      avatar: "/team-avatars/ShafiA.jpg",
    },
    {
      name: "Siham Hussein",
      position: "Marketing Executive",
      background: "Honours Commerce Co-op",
      avatar: "/team-avatars/2026/SihamH.jpg",
    },
  ];

  const eventsTeam = [
    {
      name: "Fola Olusanya",
      position: "Director of Events",
      background: "Combined Honours Economics & Kinesiology",
      avatar: "/team-avatars/FolaO.jpg",
    },
    {
      name: "Chloe Blackburn",
      position: "Events Executive",
      background: "Economics and Leadership & Civic Studies, Double Major",
      avatar: "/team-avatars/2026/ChloeB.jpg",
    },
    {
      name: "Kunal Rai",
      position: "Events Executive",
      background: "Honours Economics Co-op",
      avatar: "/team-avatars/2026/KunalR.jpg",
    },
    {
      name: "Raaghav Chawla",
      position: "Events Executive",
      background: "Arts & Science",
      avatar: "/team-avatars/2026/RaaghavC.jpg",
    },
  ];
  const financeTeam = [
    {
      name: "Chizam Nkechika",
      position: "Director of Finance",
      background: "Honours Economics",
      avatar: "/team-avatars/2026/ChizamN.jpg",
    },
    {
      name: "Ashna Ondhia",
      position: "Finance Executive",
      background: "Honours Commerce Co-op",
      avatar: "/team-avatars/2026/AshnaO.jpg",
    },
    {
      name: "Afrah Khan",
      position: "Finance Executive",
      background: "Honours Economics Co-op",
      avatar: "/team-avatars/2026/AfrahK.jpg",
    },
  ];

  const operationsTeam = [
    {
      name: "Justin Piper Merrett",
      position: "Internal Coordinator",
      background: "Honours Economics",
      avatar: "/team-avatars/2026/JustinPM.jpg",
    },
    {
      name: "Ali Fadoo",
      position: "Web Developer",
      background: "Honours Economics & Computer Science",
      avatar: "/team-avatars/2026/AliF.jpg",
    },
  ];

  const otherTeam = [
    {
      name: "Derek Tat",
      position: "First Year Representative",
      background: "Honours Economics",
      avatar: "/team-avatars/2026/DerekT.jpg",
    },
    {
      name: "Bhumika Sharma",
      position: "First Year Representative",
      background: "Social Science",
      avatar: "/team-avatars/2026/BhumikaS.jpg",
    },
    {
      name: "Charlotte Park",
      position: "First Year Representative",
      background: "Social Science",
      avatar: "/team-avatars/2026/CharlotteP.jpg",
    },
    {
      name: "Duaa Disi",
      position: "First Year Representative",
      background: "Economics",
      avatar: "/team-avatars/2026/DuaaD.jpg",
    },
    {
      name: "Jason Krone",
      position: "First Year Representative",
      background: "Social Science",
      avatar: "/team-avatars/2026/JasonK.jpg",
    },
  ];

  // The Applied Pod team (podcast)
  const appliedPodTeam = [
    {
      name: "Seoa Mo",
      position: "Podcast Lead",
      background: "Honours Political Science, Minor in Economics",
      avatar: "/team-avatars/2026/SeoaM.jpg",
    },
    {
      name: "Simon Richer",
      position: "Communications & Outreach Director",
      background: "Honours Economics",
      avatar: "/team-avatars/applied-pod/SimonR.jpg",
    },
    {
      name: "Afra Khan",
      position: "Marketing Director",
      background: "Honours Economics Specialist, Minor in Business",
      avatar: "/team-avatars/applied-pod/AfraK.jpg",
    },
    {
      name: "Ilham Alabi",
      position: "Content & Research Executive",
      background: "Honours Economics & Mathematics",
      avatar: "/team-avatars/applied-pod/IlhamA.jpg",
    },
    {
      name: "Myeisha Kotea",
      position: "Content & Research Executive",
      background: "Honours Economics, Minor in Accounting & Financial Management",
      avatar: "/team-avatars/applied-pod/MyeishaK.jpg",
    },
    {
      name: "Kai Thoma",
      position: "Content & Research Executive",
      background: "Commerce, Finance Specialization, Co-op",
      avatar: "/team-avatars/applied-pod/KaiT.jpg",
    },
    {
      name: "Khushi Bhardwaj",
      position: "Communications & Outreach Executive",
      background: "Honours Economics Co-op",
      avatar: "/team-avatars/applied-pod/KhushiB.jpg",
    },
    {
      name: "Danya Hakeem",
      position: "Communications & Outreach Executive",
      background: "",
      avatar: "/team-avatars/applied-pod/DanyaH.jpg",
    },
    {
      name: "Anoushka Anil",
      position: "Marketing Executive",
      background: "Honours Business, Minor in Communications",
      avatar: "/team-avatars/applied-pod/AnoushkaA.jpg",
    },
    {
      name: "Ayaan Siddiqui",
      position: "Marketing Executive",
      background: "Economics Co-op",
      avatar: "/team-avatars/applied-pod/AyaanS.jpg",
    },
  ];

  // The Rational Choice team (Issue 2: Economic Horizons)
  const magazineTeam = [
    {
      name: "Giulia Bernardini",
      position: "Co-Editor-in-Chief",
      background: "Honours Economics Specialist",
      avatar: "/team-avatars/rational-choice/GiuliaB-v2.jpg",
    },
    {
      name: "Maddie Taylor",
      position: "Co-Editor-in-Chief",
      background: "Honours Economics & Political Science",
      avatar: "/team-avatars/rational-choice/MaddieT-v2.jpg",
    },
    {
      name: "Chloe Wentzell",
      position: "Creative Director",
      background: "Honours Economics Specialist, Minor in English & Cultural Studies",
      avatar: "/team-avatars/rational-choice/ChloeW-trc-v2.jpg",
    },
    {
      name: "Fatima Naqvi",
      position: "Director of Editing",
      background: "Political Science, Second Degree",
      avatar: "/team-avatars/rational-choice/FatimaN-v2.jpg",
    },
    {
      name: "Laiba Imtiaz",
      position: "Writer",
      background: "Honours Economics",
      avatar: "/team-avatars/rational-choice/LaibaI-trc-v2.jpg",
    },
    {
      name: "Ria Prinson",
      position: "Writer",
      background: "Integrated Business & Humanities",
      avatar: "/team-avatars/rational-choice/RiaP-v2.jpg",
    },
    {
      name: "Alisha Jafri",
      position: "Outreach Coordinator",
      background: "Integrated Business & Humanities",
      avatar: "/team-avatars/rational-choice/AlishaJ-v2.jpg",
    },
    {
      name: "Logan Rae",
      position: "Editor",
      background: "History & English",
      avatar: "/team-avatars/rational-choice/LoganR-v2.jpg",
    },
    {
      name: "Zahra Karani",
      position: "Layout Designer",
      background: "Economics",
      avatar: "/team-avatars/rational-choice/ZahraK-v2.jpg",
    },
    {
      name: "Gargi Moghe",
      position: "Layout Designer",
      background: "Honours Economics Co-op",
      avatar: "/team-avatars/rational-choice/GargiM-v2.jpg",
    },
    {
      name: "Niki Davaran",
      position: "First-Year Rep",
      background: "Social Science",
      avatar: "/team-avatars/rational-choice/NikiD-v2.jpg",
    },
    {
      name: "Sophia Peters",
      position: "First-Year Rep",
      background: "Business",
      avatar: "/team-avatars/rational-choice/SophiaP-v2.jpg",
    },
  ];

  return (
    <>
      <Head>
        <title>Meet Our Team | McMaster Economics Society</title>
        <meta
          name="description"
          content="Learn about the McMaster Economics Society - our mission, values, and impact on student life."
        />
      </Head>
      <div className={styles.pageContainer}>
        <div className={styles.contentWrapper}>
          {/* Page Header */}
          <div className={styles.pageHeader}>
            <h1 className={styles.pageTitle}>Meet our Team</h1>
            <p className={styles.pageSubtitle}>
              Let&apos;s get to know the people leading the way at MES!
            </p>
          </div>

          {/* Team Sections */}
          <TeamSection
            title="Executive Leadership"
            members={executiveLeadership}
          />
          <TeamSection title="Marketing Team" members={marketingTeam} />
          <TeamSection title="Events Team" members={eventsTeam} />
          <TeamSection title="Academic Team" members={academicTeam} />
          <TeamSection title="Finance Team" members={financeTeam} />
          <TeamSection title="Communications Team" members={operationsTeam} />
          <TeamSection title="The Rational Choice Team" members={magazineTeam} />
          <TeamSection title="The Applied Pod Team" members={appliedPodTeam} />
          <TeamSection title="First Year Reps" members={otherTeam} />
        </div>
      </div>
    </>
  );
}
