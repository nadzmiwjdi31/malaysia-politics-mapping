import type { ConstitutionArticle, Institution, InstitutionLink, Topic } from './types'

const updated = '2026-12-22'

export const systemTopics: Topic[] = [
  { id: 'constitutional-monarchy', title: 'Constitutional monarchy', group: 'Foundations', updated,
    summary: 'Malaysia’s king reigns under a written constitution, for a fixed term, chosen from among nine hereditary rulers.',
    sections: [
      { h: 'A rotating crown', p: ['The Yang di-Pertuan Agong is head of state for the whole Federation. The office rotates: every five years the Conference of Rulers elects one of the nine hereditary state rulers. No other monarchy in the world works quite this way.', 'Four states (Penang, Melaka, Sabah and Sarawak) have no hereditary ruler. They have a Yang di-Pertua Negeri, or governor, appointed by the Agong. Governors do not vote for or serve as Agong.'] },
      { h: 'Advice as the rule, discretion as the exception', p: ['Under Article 40 the Agong acts on the advice of the Cabinet or a minister acting under its authority. The Constitution then lists exceptions. The two that matter most in politics are choosing a prime minister and withholding consent to a request to dissolve Parliament.', 'For decades these discretions seemed theoretical, because one coalition always won clearly. Between 2020 and 2022 no bloc had an obvious majority, and the palace’s judgement decided who governed on three occasions.'] },
      { h: 'The Conference of Rulers', p: ['The nine rulers and four governors meet as the Majlis Raja-Raja. Only the nine rulers take part in electing the Agong and in matters touching royal privileges and religion. Certain constitutional amendments, including those on the position of the rulers, the special position of the Malays and natives, and the national language, need the Conference’s consent under Article 159(5).'] },
    ],
    perspectives: [
      { view: 'The palace as stabiliser', case: 'Supporters argue that an institution above parties gave the country a way through hung parliaments without violence or a military role.' },
      { view: 'The palace as political actor', case: 'Critics accept the legality but worry that private audiences and statutory declarations replace an open vote on the floor of the House.' },
    ],
    refs: ['fc', 'harding', 'faruqi'], articles: ['32', '38', '40', '159'], related: ['system/prime-minister-cabinet', 'cases/hung-parliament-2022', 'glossary/royal-discretion'] },

  { id: 'parliamentary-democracy', title: 'Parliamentary democracy', group: 'Foundations', updated,
    summary: 'Voters choose the lower house. The lower house decides who governs.',
    sections: [
      { h: 'Confidence is the hinge', p: ['Malaysians do not elect a prime minister. They elect 222 members of the Dewan Rakyat. Whoever is likely to command the confidence of a majority of those members becomes prime minister, and stays only as long as that confidence lasts.', 'This makes the working number 112. A government with 112 seats can pass ordinary laws and survive a confidence vote if everyone attends. Changing most of the Constitution needs two-thirds of the total membership, which is 148.'] },
      { h: 'Westminster, adapted', p: ['The model came from Britain, but Malaysia changed it. It has a written and supreme constitution, a federal structure, an elective monarchy and a judiciary that can strike down laws. Parliament is therefore powerful but not sovereign in the British sense.'] },
      { h: 'How democratic?', p: ['Scholars have used terms such as “semi-democracy”, “competitive authoritarianism” and “repressive-responsive regime” for the system before 2018: elections were real, but the contest was tilted. Since 2018 power has changed hands several times, and many analysts now describe the system as an electoral democracy with unfinished institutional reform. The label is still argued over.'] },
    ],
    refs: ['case', 'crouch', 'levitsky', 'harding'], articles: ['43', '44', '55'], related: ['system/elections', 'dynamics/institutional-reform', 'glossary/westminster-system'] },

  { id: 'constitutional-framework', title: 'The federal constitutional framework', group: 'Foundations', updated,
    summary: 'The Federal Constitution is the supreme law. Any later law that conflicts with it is void to the extent of the conflict.',
    sections: [
      { h: 'Origins', p: ['The Constitution was drafted by a commission led by Lord Reid, revised after negotiation between the Alliance, the Rulers and the British, and came into force on Merdeka Day, 31 August 1957. It was substantially amended in 1963 to bring in Sabah, Sarawak and Singapore.'] },
      { h: 'What it does', p: ['It creates the institutions of government, divides power between the Federation and the states, guarantees a list of fundamental liberties, and records a set of political settlements: Islam as the religion of the Federation, Malay as the national language, the special position of the Malays and the natives of Sabah and Sarawak, and the legitimate interests of other communities.'] },
      { h: 'How it changes', p: ['Most amendments need a two-thirds majority of the total membership in each House. Some also need the consent of the Conference of Rulers, and some affecting Sabah and Sarawak need the concurrence of the state’s governor. Ruling coalitions held two-thirds for almost all of the period from 1957 to 2008, and the text was amended many times. Since then an amendment has usually needed support from across the aisle.'] },
    ],
    refs: ['fc', 'reid', 'fernando', 'harding'], articles: ['4', '159', '3', '153'], related: ['system/fundamental-liberties', 'history/merdeka-1957', 'system/federal-state'] },

  { id: 'fundamental-liberties', title: 'Fundamental liberties', group: 'Foundations', updated,
    summary: 'Articles 5 to 13 protect liberty, equality, speech, religion, education and property. Several come with wide exceptions.',
    sections: [
      { h: 'Rights and their limits', p: ['Part II of the Constitution protects life and personal liberty, bars slavery, retrospective punishment and banishment, and guarantees equality, freedom of movement, speech, assembly, association, religion, education and property.', 'Many clauses let Parliament impose restrictions. Article 10 allows limits on speech in the interest of security, public order, morality and other grounds. The practical question is usually how much restriction a court will accept as constitutional.'] },
      { h: 'Restrictions that have mattered', p: ['The Internal Security Act 1960 allowed detention without trial until its repeal in 2012. The Sedition Act 1948, the Printing Presses and Publications Act 1984, the Communications and Multimedia Act 1998 and the Security Offences (Special Measures) Act 2012 remain central to debate about speech and liberty.'] },
    ],
    refs: ['fc', 'faruqi', 'harding', 'fh'], articles: ['5', '8', '10', '11'], related: ['dynamics/media-freedom', 'glossary/judicial-review'] },

  { id: 'separation-of-powers', title: 'Separation of powers', group: 'Foundations', updated,
    summary: 'Three branches check one another on paper. In practice the executive sits inside the legislature and has usually led it.',
    sections: [
      { h: 'Three branches', p: ['Parliament makes law, the executive carries it out, and the courts interpret it. As in other parliamentary systems, ministers must be members of Parliament, so the first two branches overlap.'] },
      { h: 'Where the balance has shifted', p: ['The 1988 judicial crisis is the usual turning point in accounts of Malaysian judicial independence. In that year Parliament amended Article 121 to remove the statement that “the judicial power of the Federation” is vested in the courts, and the Lord President, Salleh Abas, was removed after a tribunal hearing.', 'Later Federal Court decisions, including Semenyih Jaya (2017) and Indira Gandhi (2018), held that judicial review is part of the Constitution’s basic structure. Later benches have not always agreed on how far that doctrine reaches.'] },
      { h: 'Other fusions of power', p: ['The attorney general is both the government’s legal adviser and the public prosecutor. A constitutional amendment to separate the two offices was introduced in 2026 but had not passed by the end of the parliamentary year.'] },
    ],
    refs: ['harding', 'srilempah', 'indira', 'n-agpp'], articles: ['121', '145', '39', '44'], related: ['monitor/ag-pp-separation', 'system/judiciary', 'cases/judicial-crisis-1988'] },

  { id: 'yang-di-pertuan-agong', title: 'The Yang di-Pertuan Agong', group: 'Institutions', updated,
    summary: 'Head of state, commander of the armed forces, and the person who must decide who commands a majority.',
    sections: [
      { h: 'Election and term', p: ['The Conference of Rulers elects the Agong by secret ballot for five years. Sultan Ibrahim of Johor took office on 31 January 2024 as the seventeenth Agong.'] },
      { h: 'Functions', p: ['The Agong appoints the prime minister, appoints ministers, judges and commissioners on advice, assents to bills, opens Parliament and may proclaim an emergency under Article 150 when satisfied that a grave one exists. Most of these powers are exercised on advice.', 'If the Agong does not assent to a bill within 30 days it becomes law as if he had. That rule dates from amendments in 1983–84 and 1994.'] },
      { h: 'Head of Islam', p: ['Each ruler is head of Islam in his own state. The Agong holds that role for the Federal Territories, Penang, Melaka, Sabah and Sarawak, and in his own state.'] },
    ],
    refs: ['fc', 'harding'], articles: ['32', '40', '43', '150', '66'], related: ['system/constitutional-monarchy', 'monitor/bn-withdrawal'] },

  { id: 'prime-minister-cabinet', title: 'The Prime Minister and Cabinet', group: 'Institutions', updated,
    summary: 'The Cabinet is collectively responsible to Parliament. The prime minister chooses it, chairs it and can end it.',
    sections: [
      { h: 'Appointment', p: ['Article 43(2)(a) asks the Agong to appoint a member of the Dewan Rakyat who in his judgement is likely to command the confidence of the majority. The test is about support, not about leading the largest party.'] },
      { h: 'Reach of the office', p: ['The prime minister advises on ministers, on the dissolution of Parliament and on many senior public appointments. From 2001 to 2018, and again from 2022, the prime minister was also finance minister. In the reshuffle of December 2026 the finance portfolio passed to Johan Mahmood Merican.', 'A constitutional amendment to limit any prime minister to ten years failed in the Dewan Rakyat on 2 March 2026. It received 146 votes and needed 148.'] },
      { h: 'Losing office', p: ['Under Article 43(4), a prime minister who no longer commands a majority must tender the Cabinet’s resignation, unless the Agong grants a request to dissolve Parliament. The Constitution does not say how the loss of confidence must be shown. In the Perak case Nizar v Zambry (2010) the Federal Court accepted that evidence outside the assembly could be enough.'] },
    ],
    refs: ['fc', 'n-term', 'n-sworn', 'harding'], articles: ['43', '40'], related: ['system/constitutional-monarchy', 'monitor/pm-term-limit', 'cases/sheraton-move'] },

  { id: 'parliament', title: 'Parliament: Dewan Rakyat and Dewan Negara', group: 'Institutions', updated,
    summary: 'An elected lower house of 222 and a mostly appointed upper house of 70.',
    sections: [
      { h: 'Dewan Rakyat', p: ['The 222 members each win a single constituency. The House makes and unmakes governments, controls taxation and spending, and lasts at most five years from its first sitting.'] },
      { h: 'Dewan Negara', p: ['The Senate has 70 members. State assemblies elect 26, two for each state. The Agong appoints 44 on advice, four of them for the federal territories. A senator’s term is three years, and nobody may serve more than two.', 'The Senate can delay but not defeat most legislation: about a month for a money bill and about a year for others. Because most senators are appointed on federal advice, it has rarely acted as a house of the states.'] },
      { h: 'Defection', p: ['Article 49A, in force from October 2022, vacates the seat of an MP who leaves the party for which they were elected. It does not apply to an MP who is expelled, and it does not stop a whole party from changing sides.'] },
    ],
    refs: ['fc', 'parlimen', 'harding'], articles: ['44', '45', '46', '49A', '68'], related: ['system/committees', 'system/lawmaking', 'glossary/anti-hopping-law'] },

  { id: 'lawmaking', title: 'How a bill becomes law', group: 'Institutions', updated,
    summary: 'Three readings in each House, royal assent, then publication in the Gazette.',
    sections: [
      { h: 'Who writes the bills', p: ['Almost every bill that passes is a government bill, drafted by the Attorney General’s Chambers and cleared by Cabinet. Private members’ bills exist in the standing orders but rarely get debating time.'] },
      { h: 'Where scrutiny happens', p: ['The second reading debates the principle and the committee stage examines each clause. Most bills go to a committee of the whole House rather than a specialised committee, which limits close examination. Referral to a select committee, as happened with the Freedom of Information Bill in 2026, is becoming more common.'] },
    ],
    refs: ['parlimen', 'fc', 'n-foi'], articles: ['66', '68', '159'], related: ['system/committees', 'system/parliament'] },

  { id: 'committees', title: 'Parliamentary committees', group: 'Institutions', updated,
    summary: 'Small cross-party groups that examine spending, bills and appointments in detail.',
    sections: [
      { h: 'The Public Accounts Committee', p: ['The PAC examines whether public money was spent properly, working from the Auditor General’s reports. Its 2016 inquiry into 1MDB is its best-known work.'] },
      { h: 'Special select committees', p: ['Departmental select committees expanded after 2018 and again under the 2021 confidence and supply agreement between the government and Pakatan Harapan. They can call witnesses and shadow particular ministries. Their influence depends on staff, budget and whether ministers must respond.'] },
      { h: 'Institutional autonomy', p: ['Parliament passed the Parliamentary Services Act in 2025, restoring a separate parliamentary service similar to one abolished in 1992. Reformers see control over its own staff and budget as a condition for serious oversight.'] },
    ],
    refs: ['parlimen', 'ideas'], related: ['dynamics/institutional-reform', 'glossary/select-committee', 'system/parliament'] },

  { id: 'judiciary', title: 'The judiciary', group: 'Institutions', updated,
    summary: 'Civil courts led by the Federal Court, with separate state Syariah courts for Muslims in personal and religious matters.',
    sections: [
      { h: 'The superior courts', p: ['The Federal Court sits at the top, above the Court of Appeal and two High Courts of equal standing: one in Malaya and one in Sabah and Sarawak. Only the Federal Court decides disputes between the Federation and a state, and whether a legislature had power to make a law.'] },
      { h: 'Appointments', p: ['Since 2009 a Judicial Appointments Commission has proposed names to the prime minister, who then advises the Agong, who consults the Conference of Rulers. Critics want the prime minister’s role reduced.'] },
      { h: 'Civil and Syariah jurisdiction', p: ['Article 121(1A), added in 1988, says the civil High Courts have no jurisdiction over matters within the jurisdiction of the Syariah courts. The boundary has been tested most in cases about conversion, custody and burial. In Indira Gandhi (2018) the Federal Court held that civil courts keep judicial review over administrative decisions even where religion is involved.'] },
    ],
    refs: ['fc', 'harding', 'indira'], articles: ['121', '122B', '128'], related: ['cases/judicial-crisis-1988', 'system/separation-of-powers', 'glossary/syariah-courts'] },

  { id: 'states', title: 'State governments and assemblies', group: 'Federation', updated,
    summary: 'Thirteen states, each with its own constitution, assembly and executive council.',
    sections: [
      { h: 'Structure', p: ['Each state has a ruler or governor, a single-chamber state legislative assembly, and an executive council (a cabinet in Sabah and Sarawak). The head of government is a Menteri Besar in states with a ruler and a Chief Minister in the others. Sarawak has called its head of government the Premier since 2022.'] },
      { h: 'Elections at different times', p: ['State assemblies can be dissolved separately from Parliament. Since 2020 most have been, so Malaysia now has a rolling calendar of state elections that act as tests of national mood. In 2026 Johor, Negeri Sembilan, Melaka and Sarawak all voted.'] },
      { h: 'Powers', p: ['Land, local government, Islamic law for Muslims and forestry are state matters, which makes states important in development and religious policy even though their own revenues are small.'] },
    ],
    refs: ['fc', 'meco-data', 'yeoh-fed'], articles: ['71', '74', '76'], related: ['system/federal-state', 'monitor/negeri-sembilan', 'elections/states'] },

  { id: 'federal-state', title: 'Federal–state relations', group: 'Federation', updated,
    summary: 'A federation in form, but one of the more centralised ones in practice, especially in finance.',
    sections: [
      { h: 'Three lists', p: ['The Ninth Schedule sorts subjects into Federal, State and Concurrent lists. The federal list is long and covers finance, education, health, police, defence and trade. If federal and state law conflict, federal law prevails.'] },
      { h: 'Money', p: ['The Federation collects the major taxes. States depend on land revenue, some natural resource income and federal grants. Petroleum has been vested in Petronas since the Petroleum Development Act 1974, with a 5% cash payment to producing states. Sarawak has challenged that settlement through its own laws and negotiation.'] },
      { h: 'Party politics', p: ['For decades the same coalition held Putrajaya and most states, so disputes were settled inside the party. When opposition parties governed Kelantan, Terengganu, Penang, Selangor or Sabah, grants, water and appointments became public arguments.'] },
    ],
    refs: ['fc', 'yeoh-fed', 'chin', 'harding'], articles: ['74', '75', '109', '112C'], related: ['system/sabah-sarawak', 'dynamics/federal-state-tensions', 'monitor/sabah-40'] },

  { id: 'sabah-sarawak', title: 'Sabah, Sarawak and the Malaysia Agreement', group: 'Federation', updated,
    summary: 'Two states joined on negotiated terms in 1963, and hold powers that other states do not.',
    sections: [
      { h: 'Special safeguards', p: ['Sabah and Sarawak control immigration into their territory, have extra legislative subjects such as native law and ports, their own High Court, wider use of English, and special grants under Articles 112C and 112D. Article 161E protects several of these terms from amendment without state concurrence.'] },
      { h: 'Status', p: ['A constitutional amendment passed in December 2021 restored wording in Article 1(2) that distinguishes Sabah and Sarawak from the states of Peninsular Malaysia and refers to the Malaysia Agreement 1963. Supporters called it recognition of equal partnership. Critics said the change was symbolic until revenue and representation follow.'] },
      { h: 'Representation', p: ['Sabah has 25 parliamentary seats and Sarawak 31, about a quarter of the House. Leaders in both states want a third, on the argument that 1963 gave the non-Malayan states an effective veto over constitutional change.'] },
    ],
    refs: ['ma63', 'cobbold', 'chin', 'fc'], articles: ['1', '112C', '161E'], related: ['dynamics/sabah-sarawak-autonomy', 'monitor/sabah-40', 'history/malaysia-1963'] },

  { id: 'elections', title: 'Elections and the electoral system', group: 'Elections', updated,
    summary: 'Single-member constituencies, one vote each, most votes wins. The rules turn modest leads into large majorities.',
    sections: [
      { h: 'First past the post', p: ['Each constituency returns one member. The candidate with the most votes wins, even with well under half. Votes for losing candidates, and surplus votes for winners, do not count towards seats.', 'The effect can be large. In 2004 BN won 64% of the vote and 90% of the seats. In 2013 it won 47% of the vote, less than its main rival, and 60% of the seats.'] },
      { h: 'Unequal constituencies', p: ['The Constitution allows weight to be given to rural areas, and a 1973 amendment removed fixed limits on how unequal seats could be. At GE15 the largest constituency had more than ten times the electors of the smallest. Critics call this malapportionment. Defenders say sparsely populated areas are harder to represent.'] },
      { h: 'Who votes', p: ['Since December 2021 citizens can vote at 18 and are registered automatically. The electorate grew from 14.9 million in 2018 to 21.1 million in 2022.'] },
    ],
    refs: ['meco', 'ostwald2013', 'spr', 'fc'], articles: ['113', '119'], related: ['elections', 'glossary/malapportionment', 'system/election-commission'] },

  { id: 'election-commission', title: 'The Election Commission', group: 'Elections', updated,
    summary: 'The constitutional body that runs elections, keeps the roll and draws the boundaries.',
    sections: [
      { h: 'Mandate', p: ['Article 113 gives the Commission three jobs: conducting elections, keeping the electoral roll and reviewing constituency boundaries at intervals of at least eight years. Members are appointed by the Agong after consulting the Conference of Rulers and can be removed only in the same way as a Federal Court judge.'] },
      { h: 'Points of dispute', p: ['Civil society groups, led by Bersih since 2006, have criticised boundary changes, roll integrity, short campaigns and media access. Some demands have been met, including indelible ink from 2013 and automatic registration from 2021. Boundary changes still need a simple majority in the Dewan Rakyat, so the government of the day has a say in the map.'] },
    ],
    refs: ['spr', 'ostwald2013', 'weiss2006', 'fc'], articles: ['113', '114'], related: ['system/elections', 'dynamics/civil-society', 'glossary/delimitation'] },

  { id: 'public-administration', title: 'Political appointments and public administration', group: 'Institutions', updated,
    summary: 'A permanent civil service, a large network of government-linked bodies, and a contested line between the two.',
    sections: [
      { h: 'The civil service', p: ['The Public Services Commission and similar bodies appoint and discipline most officials. The Chief Secretary to the Government leads the service. In principle officials serve whichever government holds office.'] },
      { h: 'Boards and government-linked companies', p: ['Ministers influence appointments to statutory bodies, government-linked companies and investment funds. Politicians have often been given chairmanships, which rewards loyalty and helps hold coalitions together. Research by Gomez and colleagues documents how far control converges on the finance ministry.'] },
      { h: 'Reform proposals', p: ['Proposals include parliamentary vetting of key appointments, published selection criteria and a ban on sitting MPs chairing state companies. Each reduces an instrument that prime ministers have used to manage their coalitions, which helps explain slow progress.'] },
    ],
    refs: ['gomez2017', 'ideas', 'washida'], related: ['dynamics/patronage', 'dynamics/institutional-reform', 'glossary/government-linked-company'] },
]

export const institutions: Institution[] = [
  { id: 'agong', name: 'Yang di-Pertuan Agong', short: 'Agong', kind: 'crown', x: 500, y: 60, role: 'Head of state. Appoints the prime minister and acts on advice in most other matters.', basis: 'Articles 32–40', link: '/system/yang-di-pertuan-agong' },
  { id: 'rulers', name: 'Conference of Rulers', kind: 'crown', x: 200, y: 60, role: 'Nine rulers and four governors. Elects the Agong and must consent to certain laws.', basis: 'Article 38, Fifth Schedule', link: '/system/constitutional-monarchy' },
  { id: 'pm', name: 'Prime Minister', kind: 'executive', x: 500, y: 185, role: 'Leads the government while holding the confidence of the Dewan Rakyat.', basis: 'Article 43', link: '/system/prime-minister-cabinet' },
  { id: 'cabinet', name: 'Cabinet', kind: 'executive', x: 500, y: 290, role: 'Collectively responsible to Parliament for government policy.', basis: 'Article 43(3)', link: '/system/prime-minister-cabinet' },
  { id: 'ag', name: 'Attorney General', short: 'Attorney General', kind: 'executive', x: 735, y: 230, role: 'Government legal adviser and, at present, also public prosecutor.', basis: 'Article 145', link: '/system/separation-of-powers' },
  { id: 'dr', name: 'Dewan Rakyat', kind: 'legislature', x: 250, y: 290, role: '222 elected members. Makes laws and decides who governs.', basis: 'Article 46', link: '/system/parliament' },
  { id: 'dn', name: 'Dewan Negara', kind: 'legislature', x: 90, y: 185, role: '70 senators, 26 elected by state assemblies and 44 appointed. Revises and delays.', basis: 'Article 45', link: '/system/parliament' },
  { id: 'courts', name: 'Superior courts', kind: 'judiciary', x: 890, y: 290, role: 'Interpret the Constitution and review the legality of government action.', basis: 'Articles 121–131A', link: '/system/judiciary' },
  { id: 'jac', name: 'Judicial Appointments Commission', short: 'Judicial Appts. Commission', kind: 'independent', x: 880, y: 110, role: 'Proposes candidates for the superior courts to the prime minister.', basis: 'JAC Act 2009', link: '/system/judiciary' },
  { id: 'spr', name: 'Election Commission', kind: 'independent', x: 250, y: 415, role: 'Runs elections, keeps the roll, reviews boundaries.', basis: 'Articles 113–114', link: '/system/election-commission' },
  { id: 'service', name: 'Public service', kind: 'executive', x: 735, y: 415, role: 'Permanent administration that carries out policy.', basis: 'Part X', link: '/system/public-administration' },
  { id: 'dun', name: 'State assemblies', kind: 'state', x: 90, y: 415, role: 'Thirteen elected assemblies that make state law and elect 26 senators.', basis: 'Eighth Schedule', link: '/system/states' },
  { id: 'mb', name: 'State governments', kind: 'state', x: 500, y: 415, role: 'Menteri Besar, Chief Minister or Premier, with an executive council.', basis: 'Eighth Schedule', link: '/system/states' },
  { id: 'voters', name: 'Voters', kind: 'people', x: 250, y: 530, role: 'Citizens aged 18 and over, registered automatically.', basis: 'Article 119', link: '/system/elections' },
]
export const institutionLinks: InstitutionLink[] = [
  { from: 'rulers', to: 'agong', label: 'elects', detail: 'Elects the Agong from among the nine rulers for a five-year term.' },
  { from: 'agong', to: 'pm', label: 'appoints', detail: 'Appoints the MP likely to command a majority, using his own judgement (Article 43(2)(a)).' },
  { from: 'pm', to: 'agong', label: 'advises', detail: 'Advises on ministers, judges and dissolution. The Agong may refuse a dissolution.' },
  { from: 'pm', to: 'cabinet', label: 'leads', detail: 'Chooses ministers, who are formally appointed by the Agong on advice.' },
  { from: 'cabinet', to: 'dr', label: 'answers to', detail: 'Collectively responsible to Parliament. Falls if confidence is lost.' },
  { from: 'dr', to: 'pm', label: 'sustains', detail: 'The prime minister survives only with majority confidence, currently 112 of 222 if every seat is filled.' },
  { from: 'dn', to: 'dr', label: 'revises', detail: 'Reviews bills and can delay, but not finally block, most of them.' },
  { from: 'agong', to: 'dn', label: 'appoints 44', detail: 'Appoints 44 of 70 senators, on advice.' },
  { from: 'dun', to: 'dn', label: 'elect 26', detail: 'Each of the thirteen assemblies elects two senators.' },
  { from: 'courts', to: 'cabinet', label: 'review', detail: 'Can quash unlawful executive action through judicial review.' },
  { from: 'courts', to: 'dr', label: 'review law', detail: 'Can declare a law void if it breaches the Constitution (Articles 4 and 128).' },
  { from: 'jac', to: 'pm', label: 'recommends', detail: 'Sends the prime minister names for judicial office. He may ask for more.' },
  { from: 'agong', to: 'courts', label: 'appoints judges', detail: 'On the prime minister’s advice, after consulting the Conference of Rulers (Article 122B).' },
  { from: 'ag', to: 'cabinet', label: 'advises', detail: 'Provides legal advice to the government.' },
  { from: 'ag', to: 'courts', label: 'prosecutes', detail: 'Has discretion to start, conduct or stop criminal proceedings (Article 145(3)).' },
  { from: 'cabinet', to: 'service', label: 'directs', detail: 'Sets policy that ministries and agencies carry out.' },
  { from: 'spr', to: 'dr', label: 'draws seats', detail: 'Proposes boundaries, which the Dewan Rakyat approves by simple majority.' },
  { from: 'spr', to: 'voters', label: 'registers', detail: 'Maintains the roll and runs polling.' },
  { from: 'voters', to: 'dr', label: 'elect', detail: 'Choose one MP per constituency by simple plurality.' },
  { from: 'voters', to: 'dun', label: 'elect', detail: 'Choose state assembly members, sometimes on a different date from the general election.' },
  { from: 'dun', to: 'mb', label: 'sustain', detail: 'A state government needs the confidence of its assembly.' },
  { from: 'cabinet', to: 'mb', label: 'funds', detail: 'Federal grants and development spending give Putrajaya leverage over states.' },
]

export const billStages: { id: string; name: string; where: string; what: string; time: string; fail: string }[] = [
  { id: 'policy', name: 'Policy and drafting', where: 'Ministry, Attorney General’s Chambers', what: 'A ministry prepares a policy. The Attorney General’s Chambers drafts the text and Cabinet approves it.', time: 'Months to years', fail: 'Many proposals stop here. The Political Financing Bill was still at this stage in December 2026.' },
  { id: 'first', name: 'First reading', where: 'Dewan Rakyat (usually)', what: 'The bill is formally introduced. Only its title is read and there is no debate.', time: 'Minutes', fail: 'A bill can wait on the order paper and lapse when Parliament is dissolved.' },
  { id: 'second', name: 'Second reading', where: 'Dewan Rakyat', what: 'Members debate the principle. A vote follows. Constitutional amendments need two-thirds of all members here and at third reading.', time: 'Hours to days', fail: 'The bill to cap a prime minister’s tenure failed on 2 March 2026 with 146 votes, two short of 148.' },
  { id: 'committee', name: 'Committee stage', where: 'Committee of the whole House or a select committee', what: 'Clauses are examined one by one and amendments are moved.', time: 'Hours, or months in select committee', fail: 'Referral can improve a bill or shelve it.' },
  { id: 'third', name: 'Third reading', where: 'Dewan Rakyat', what: 'The final text is approved and sent to the other House.', time: 'Usually same day', fail: 'Rarely fails once the second reading has passed.' },
  { id: 'senate', name: 'Dewan Negara', where: 'Upper House', what: 'The same stages are repeated. The Senate may propose amendments, which return to the Dewan Rakyat.', time: 'Days to weeks', fail: 'The Senate can delay a money bill for about a month and other bills for about a year (Article 68).' },
  { id: 'assent', name: 'Royal assent', where: 'Yang di-Pertuan Agong', what: 'The Agong assents by affixing the Public Seal. Some subjects also need the consent of the Conference of Rulers.', time: 'Within 30 days', fail: 'After 30 days the bill becomes law as if he had assented (Article 66(4A)).' },
  { id: 'gazette', name: 'Gazette and commencement', where: 'Federal Gazette', what: 'The Act is published. It takes effect on publication or on a date the minister appoints.', time: 'Varies', fail: 'Some Acts pass but wait years for a commencement date, or never receive one.' },
]

export const pmPaths: { id: string; situation: string; steps: { t: string; d: string }[]; example: string; link: string }[] = [
  { id: 'clear', situation: 'One coalition wins 112 seats or more', steps: [
    { t: 'Results are declared', d: 'The Election Commission certifies the 222 results.' },
    { t: 'The coalition names its candidate', d: 'By convention this is the coalition leader, although the Constitution does not require it.' },
    { t: 'The Agong applies the test', d: 'He appoints the MP who in his judgement is likely to command the majority’s confidence. Here the answer is obvious.' },
    { t: 'Swearing-in and Cabinet', d: 'The prime minister takes the oath and advises on ministers.' }], example: 'Every general election from 1959 to 2018 followed this path.', link: '/history/ge14-2018' },
  { id: 'hung', situation: 'No coalition reaches 112', steps: [
    { t: 'Blocs negotiate', d: 'Coalitions approach one another and the East Malaysian parties, whose seats usually decide the outcome.' },
    { t: 'The palace collects evidence', d: 'The Agong may ask party leaders for names, call MPs to audiences or accept statutory declarations.' },
    { t: 'Consultation with the rulers', d: 'In November 2022 the Agong consulted the Conference of Rulers and proposed a unity government.' },
    { t: 'Appointment', d: 'The MP judged likely to command a majority is appointed. In 2022 that was Anwar Ibrahim, five days after polling.' },
    { t: 'A test in the House', d: 'A confidence motion is not constitutionally required but shows the majority openly. Anwar’s passed by voice vote on 19 December 2022.' }], example: 'November 2022: PH 82, PN 74, BN 30, GPS 23.', link: '/cases/hung-parliament-2022' },
  { id: 'loss', situation: 'A prime minister loses the majority mid-term', steps: [
    { t: 'Support is withdrawn', d: 'A party or group of MPs says it no longer supports the prime minister. This alone does not remove him.' },
    { t: 'The numbers are tested', d: 'By a confidence vote, by the budget vote or by evidence presented to the Agong.' },
    { t: 'If the majority is gone', d: 'Article 43(4) requires the prime minister to resign with the Cabinet, or ask for a dissolution, which the Agong may refuse.' },
    { t: 'A new appointment or an election', d: 'If another MP can command a majority the Agong may appoint them. If not, voters decide.' }], example: 'Mahathir resigned in February 2020, and Muhyiddin in August 2021. In December 2026 BN withdrew support, but Anwar says he still holds a majority.', link: '/monitor/bn-withdrawal' },
]

export const powers: { subject: string; list: 'Federal' | 'State' | 'Concurrent' | 'Sabah & Sarawak'; note: string }[] = [
  { subject: 'External affairs and treaties', list: 'Federal', note: 'Implementing a treaty on a state matter can still require consultation.' },
  { subject: 'Defence and internal security', list: 'Federal', note: 'Includes the police, which are a single national force.' },
  { subject: 'Civil and criminal law', list: 'Federal', note: 'Also the administration of justice, apart from Syariah and native courts.' },
  { subject: 'Citizenship and immigration', list: 'Federal', note: 'Sabah and Sarawak control entry into their own territory.' },
  { subject: 'Finance and most taxation', list: 'Federal', note: 'Income tax, customs and excise are all federal.' },
  { subject: 'Trade, commerce and industry', list: 'Federal', note: '' },
  { subject: 'Education', list: 'Federal', note: 'Sarawak has funded its own schools and pressed for more authority.' },
  { subject: 'Health and medicine', list: 'Federal', note: 'Public health is concurrent.' },
  { subject: 'Labour and social security', list: 'Federal', note: '' },
  { subject: 'Communications and transport', list: 'Federal', note: '' },
  { subject: 'Oil and gas', list: 'Federal', note: 'Vested in Petronas under the 1974 Act. Contested by Sarawak and Sabah.' },
  { subject: 'Land', list: 'State', note: 'The most important state power. Parliament may pass uniform land laws under Article 76.' },
  { subject: 'Islamic law and Malay custom', list: 'State', note: 'Applies to Muslims, in personal and family law and offences against the precepts of Islam within federal limits.' },
  { subject: 'Agriculture and forestry', list: 'State', note: '' },
  { subject: 'Local government', list: 'State', note: 'Councillors have been appointed, not elected, since elections were suspended in 1965 and later abolished.' },
  { subject: 'Riverine fishing and turtles', list: 'State', note: 'A favourite example of how specific the Ninth Schedule is.' },
  { subject: 'State holidays and public works', list: 'State', note: '' },
  { subject: 'Water supplies and services', list: 'Concurrent', note: 'Moved to the Concurrent List in 2005 for Peninsular states.' },
  { subject: 'Social welfare', list: 'Concurrent', note: '' },
  { subject: 'Scholarships', list: 'Concurrent', note: '' },
  { subject: 'Town and country planning', list: 'Concurrent', note: '' },
  { subject: 'Public health and sanitation', list: 'Concurrent', note: '' },
  { subject: 'Drainage and irrigation', list: 'Concurrent', note: '' },
  { subject: 'National parks and wildlife', list: 'Concurrent', note: '' },
  { subject: 'Culture, sports and housing', list: 'Concurrent', note: '' },
  { subject: 'Native law and custom', list: 'Sabah & Sarawak', note: 'Includes native courts.' },
  { subject: 'Ports and harbours (non-federal)', list: 'Sabah & Sarawak', note: '' },
  { subject: 'Cadastral land surveys', list: 'Sabah & Sarawak', note: '' },
  { subject: 'State sales tax', list: 'Sabah & Sarawak', note: 'Sarawak applies its sales tax to petroleum products.' },
  { subject: 'Immigration into the state', list: 'Sabah & Sarawak', note: 'Peninsular Malaysians need permission to live or work there.' },
]

export const electionSteps: { t: string; when: string; d: string }[] = [
  { t: 'Dissolution', when: 'Day 0', d: 'The prime minister advises, and the Agong decides, that Parliament be dissolved. If nothing happens it dissolves automatically five years after its first sitting.' },
  { t: 'Writs and dates', when: 'Within days', d: 'The Election Commission issues writs and sets nomination and polling dates. A general election must be held within 60 days of dissolution in Peninsular Malaysia, Sabah and Sarawak alike.' },
  { t: 'Nomination', when: 'About 2 weeks before polling', d: 'Candidates file papers and pay deposits: RM10,000 for Parliament and RM5,000 for a state seat. One valid nomination means an uncontested win.' },
  { t: 'Campaign', when: 'At least 11 days', d: 'The legal minimum is 11 days. GE15’s campaign lasted 14. Spending limits apply to candidates (RM200,000 for Parliament) but not to parties.' },
  { t: 'Early and postal voting', when: 'Days before polling', d: 'Police and military vote early. Registered voters abroad and some officials vote by post.' },
  { t: 'Polling day', when: 'Usually 8am to 6pm', d: 'Voters show identity cards, have a finger inked and mark one ballot per contest.' },
  { t: 'Counting', when: 'Same evening', d: 'Ballots are counted at polling stations in front of party agents, who receive a signed result form (Borang 14).' },
  { t: 'Declaration', when: 'Night of polling', d: 'Returning officers add up the forms and declare the candidate with the most votes elected.' },
  { t: 'Petitions', when: 'Within 21 days of gazette', d: 'Results can be challenged only by an election petition heard by the High Court.' },
]

export const constitution: ConstitutionArticle[] = [
  { n: '1', title: 'Name, states and territories of the Federation', theme: 'Federation', plain: 'Names the country and lists its parts. Since 2022 it groups the states of Malaya separately from Sabah and Sarawak.', why: 'The grouping is the textual basis for claims that Sabah and Sarawak joined as partners, not as two of thirteen equal states.', note: 'Amended by Act A1642.' },
  { n: '3', title: 'Religion of the Federation', theme: 'Religion', plain: 'Islam is the religion of the Federation, and other religions may be practised in peace and harmony. The article adds that nothing in it takes away from any other provision.', why: 'One of the most argued-over lines in the Constitution. Some read it as largely ceremonial, others as giving Islam a guiding role in law.' },
  { n: '4', title: 'Supreme law of the Federation', theme: 'Foundations', plain: 'The Constitution is supreme. A later law that conflicts with it is void as far as the conflict goes.', why: 'It makes judicial review of legislation possible.' },
  { n: '5', title: 'Liberty of the person', theme: 'Liberties', plain: 'No one may be deprived of life or liberty except in accordance with law. It includes the right to know the grounds of arrest and to consult a lawyer.', why: 'Courts have disagreed on whether “law” means any statute or one that is fair.' },
  { n: '8', title: 'Equality', theme: 'Liberties', plain: 'All persons are equal before the law. Discrimination on grounds of religion, race, descent, place of birth or gender is barred except where the Constitution expressly allows it.', why: 'The exceptions, such as Article 153, matter as much as the rule. “Gender” was added in 2001.' },
  { n: '10', title: 'Speech, assembly and association', theme: 'Liberties', plain: 'Citizens may speak freely, assemble peaceably and form associations. Parliament may restrict each of these on listed grounds.', why: 'The basis for litigation over sedition, protest and university rules.' },
  { n: '11', title: 'Freedom of religion', theme: 'Religion', plain: 'Everyone may profess and practise a religion and, within limits, propagate it. States may restrict propagation of other religions to Muslims.', why: 'Central to conversion cases such as Lina Joy (2007).' },
  { n: '32', title: 'The Yang di-Pertuan Agong', theme: 'Monarchy', plain: 'Creates the office of a supreme head of the Federation, elected by the rulers for five years.', why: 'Establishes the rotating monarchy.' },
  { n: '38', title: 'Conference of Rulers', theme: 'Monarchy', plain: 'Sets out what the rulers do together, including electing the Agong and consenting to certain laws.', why: 'A constitutional check that sits outside party politics.' },
  { n: '39', title: 'Executive authority', theme: 'Executive', plain: 'Executive authority is vested in the Agong and exercisable by him, the Cabinet or authorised ministers.', why: 'The formal source of government power.' },
  { n: '40', title: 'Acting on advice', theme: 'Monarchy', plain: 'The Agong acts on Cabinet’s advice except where the Constitution says otherwise. He has discretion in appointing a prime minister and in refusing a dissolution.', why: 'Decides how much room the palace has in a crisis.' },
  { n: '43', title: 'The Cabinet', theme: 'Executive', plain: 'The Agong appoints as prime minister an MP likely to command majority confidence. A prime minister who loses it must resign or seek a dissolution.', why: 'The most consequential article in day-to-day politics.' },
  { n: '44', title: 'Parliament', theme: 'Legislature', plain: 'Legislative authority is vested in a Parliament made up of the Agong, the Dewan Negara and the Dewan Rakyat.', why: 'Makes the monarch part of the legislature.' },
  { n: '45', title: 'Composition of the Dewan Negara', theme: 'Legislature', plain: 'Two senators are elected by each state assembly. Others are appointed for the federal territories or for distinguished service.', why: 'Appointed senators now far outnumber those chosen by the states.' },
  { n: '46', title: 'Composition of the Dewan Rakyat', theme: 'Legislature', plain: 'The House has 222 elected members, with the number allocated to each state fixed in the text.', why: 'Adding seats for Sabah and Sarawak would need a two-thirds amendment.' },
  { n: '49A', title: 'Vacancy on change of party', theme: 'Legislature', plain: 'An MP who leaves the party they were elected for loses the seat. So does an MP elected as an independent who then joins a party.', why: 'The “anti-hopping law”. It answers the 2020 defections but does not cover expulsion or a whole party switching sides.', note: 'In force from 5 October 2022.' },
  { n: '54', title: 'Vacancies', theme: 'Legislature', plain: 'A casual vacancy is filled within 60 days, but no by-election is needed if Parliament has less than two years to run, unless the vacancy affects the majority.', why: 'The reason Pandan and Setiawangsa stayed empty after their MPs resigned in May 2026.' },
  { n: '55', title: 'Summoning and dissolution', theme: 'Legislature', plain: 'No more than six months may pass between sittings. Parliament lasts five years from its first meeting unless dissolved sooner.', why: 'Sets the outer limit for the next general election.' },
  { n: '66', title: 'Making laws', theme: 'Legislature', plain: 'Bills pass both Houses and go to the Agong. If he does not assent in 30 days the bill becomes law anyway.', why: 'The result of the 1983 and 1993 confrontations between government and rulers.' },
  { n: '68', title: 'Assent without the Dewan Negara', theme: 'Legislature', plain: 'Lets the Dewan Rakyat override Senate delay: about a month for money bills and a year for others.', why: 'Confirms the primacy of the elected House.' },
  { n: '71', title: 'State constitutions', theme: 'Federation', plain: 'The Federation guarantees each ruler’s succession and requires states to follow the essential provisions in the Eighth Schedule.', why: 'Relevant to disputes over state rulers and state governments.' },
  { n: '74', title: 'Division of legislative powers', theme: 'Federation', plain: 'Parliament legislates on the Federal List, states on the State List, and both on the Concurrent List.', why: 'The backbone of federalism.' },
  { n: '75', title: 'Inconsistency', theme: 'Federation', plain: 'If a valid state law conflicts with a valid federal law, the federal law wins.', why: 'One reason the federation leans to the centre.' },
  { n: '76', title: 'Uniform laws', theme: 'Federation', plain: 'Lets Parliament legislate on state subjects to implement treaties or create uniformity, or if a state asks.', why: 'Used for the National Land Code.' },
  { n: '109', title: 'Grants to states', theme: 'Finance', plain: 'Requires a capitation grant and a state road grant each year.', why: 'State finances depend on it. Many argue the formula is outdated.' },
  { n: '112C', title: 'Special grants to Sabah and Sarawak', theme: 'Finance', plain: 'Provides extra grants to the two states, with details in the Tenth Schedule.', why: 'The basis of Sabah’s claim to 40% of federal revenue derived from the state above the 1963 level.' },
  { n: '113', title: 'Conduct of elections', theme: 'Elections', plain: 'The Election Commission runs elections, keeps the roll and reviews boundaries at least eight years apart.', why: 'Places election management in one constitutional body.' },
  { n: '114', title: 'Constitution of the Election Commission', theme: 'Elections', plain: 'Members are appointed by the Agong after consulting the rulers. The Commission should enjoy public confidence.', why: 'Independence depends on how appointments are made.' },
  { n: '119', title: 'Qualifications of electors', theme: 'Elections', plain: 'Citizens aged 18 or over who live in a constituency may vote there, and registration is automatic.', why: 'The 2019 “Undi18” amendment passed without a single vote against.', note: 'In force from 15 December 2021.' },
  { n: '121', title: 'Judicial power', theme: 'Judiciary', plain: 'Creates two High Courts with powers conferred by federal law. Clause (1A) excludes them from matters within Syariah jurisdiction.', why: 'The 1988 rewording is still at the centre of debate on judicial independence.' },
  { n: '122B', title: 'Appointment of judges', theme: 'Judiciary', plain: 'Superior court judges are appointed by the Agong on the prime minister’s advice after consulting the Conference of Rulers.', why: 'Shows how much influence the prime minister keeps.' },
  { n: '128', title: 'Jurisdiction of the Federal Court', theme: 'Judiciary', plain: 'Only the Federal Court can decide whether a legislature had power to make a law, and disputes between governments.', why: 'Used in challenges to state Syariah offences, such as Nik Elin (2024).' },
  { n: '145', title: 'Attorney General', theme: 'Executive', plain: 'The attorney general advises the government and has discretion over prosecutions.', why: 'The dual role is the target of the current separation bill.' },
  { n: '149', title: 'Laws against subversion', theme: 'Emergency', plain: 'Lets Parliament pass security laws that would otherwise breach some liberties.', why: 'Used for the Internal Security Act and later security laws.' },
  { n: '150', title: 'Proclamation of emergency', theme: 'Emergency', plain: 'If the Agong is satisfied that a grave emergency exists he may proclaim one, and ordinances may be made when Parliament is not sitting.', why: 'Used in 1964, 1966, 1969, 1977 and 2021.' },
  { n: '152', title: 'National language', theme: 'Identity', plain: 'Malay is the national language. No one is prevented from using, teaching or learning another language, except for official purposes.', why: 'Frames debate on vernacular schools.' },
  { n: '153', title: 'Special position and legitimate interests', theme: 'Identity', plain: 'The Agong must safeguard the special position of the Malays and natives of Sabah and Sarawak, and the legitimate interests of other communities, including through reasonable quotas in certain fields.', why: 'The constitutional basis for some affirmative action. How far policy may go is disputed.' },
  { n: '159', title: 'Amending the Constitution', theme: 'Foundations', plain: 'Most amendments need two-thirds of all members in both Houses. Some need the Conference of Rulers’ consent.', why: 'The reason a two-thirds majority is a prize in Malaysian politics.' },
  { n: '160', title: 'Interpretation', theme: 'Identity', plain: 'Defines terms, including “Malay”: a person who professes Islam, habitually speaks Malay and conforms to Malay custom.', why: 'Ties ethnicity to religion in law, with large political consequences.' },
  { n: '161E', title: 'Safeguards for Sabah and Sarawak', theme: 'Federation', plain: 'Certain amendments affecting the two states need the concurrence of the state’s governor.', why: 'Protects core terms of the 1963 agreement.' },
]
