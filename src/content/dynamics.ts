import type { Dynamic } from './types'

const updated = '2026-12-22'

export const dynamics: Dynamic[] = [
  { id: 'coalition-politics', title: 'Coalition politics and power-sharing', group: 'Power and competition', updated,
    summary: 'No single party has ever governed Malaysia alone. What has changed is when the bargaining happens.',
    sections: [
      { h: 'Two kinds of coalition', p: ['The Alliance and Barisan Nasional were pre-election coalitions with a dominant partner. Parties shared one ticket and one logo, avoided contesting against each other, and settled disputes in private under UMNO’s lead.', 'Since 2018 coalitions have been looser and shorter. Governments formed in 2020, 2021 and 2022 were assembled after the vote or between votes, among parties that had campaigned against each other.'] },
      { h: 'Why bargains are harder to keep', p: ['When one party is dominant, junior partners have few alternatives. When four or five blocs are of similar size, each has somewhere else to go. The anti-hopping amendment stops individual MPs from switching parties, but it does not stop a whole party from leaving a government.', 'BN’s announcement of 21 December 2026 that it would leave the unity government is the clearest test so far of that distinction.'] },
    ],
    drivers: [{ factor: 'Ethnic and regional diversity', how: 'No party has a majority base in every region, so partners are needed.' }, { factor: 'First-past-the-post', how: 'Rewards parties that agree not to split the vote.' }, { factor: 'Control of federal resources', how: 'Makes being in government far more valuable than being a principled opposition.' }, { factor: 'Dominance or its absence', how: 'Sets the price partners can ask.' }],
    perspectives: [{ view: 'Consociational', case: 'Power-sharing among elites prevents conflict in a divided society (Lijphart).' }, { view: 'Dominant-party', case: 'BN was never an equal partnership. Its stability came from UMNO’s control, not consensus.' }, { view: 'Democratic', case: 'Competitive bargaining is untidy but gives smaller parties real influence for the first time.' }],
    refs: ['lijphart', 'crouch', 'saravanamuttu', 'ostwald2020', 'n-exit'], related: ['monitor/bn-withdrawal', 'cases/hung-parliament-2022', 'glossary/coalition-government', 'learn/coalition-politics'], articles: ['43', '49A'] },

  { id: 'race-religion', title: 'Race, religion and political mobilisation', group: 'Identity', updated,
    summary: 'Identity organises parties and voting, but it does so alongside class, region and generation, and it is made as well as inherited.',
    sections: [
      { h: 'Built into the rules', p: ['The Constitution defines who is Malay, protects the special position of the Malays and the natives of Sabah and Sarawak, and makes Islam the religion of the Federation while guaranteeing other faiths the right to practise. Citizenship, language and quotas were bargained over together in 1955–57.', 'Colonial censuses, immigration policy and separate schooling had already sorted people into racial categories. Scholars such as Syed Hussein Alatas and Joel Kahn trace how those categories hardened.'] },
      { h: 'How mobilisation works', p: ['Parties mobilise identity when it is the cheapest way to signal who they stand for. Claims that a community is under threat rise when competition for that community’s votes increases, as it did between UMNO, PAS and Bersatu after 2018.', 'Polling-stream estimates suggest strong ethnic patterns at GE15. They are estimates from area data, not records of individual votes, and they hide variation by age, income and state.'] },
      { h: 'What identity does not explain', p: ['Kelantan and Johor Malays have voted differently for decades. Sabah and Sarawak politics turns on region, native identity and local parties. Cost of living leads most lists of voter concerns in national surveys. An account that begins and ends with race will miss much of the story.'] },
    ],
    drivers: [{ factor: 'Constitutional categories', how: 'Give groups a legal and political stake in identity.' }, { factor: 'Party competition within groups', how: 'Encourages outbidding.' }, { factor: 'Economic insecurity', how: 'Can be framed as a communal grievance.' }, { factor: 'Mixed constituencies', how: 'Can reward moderation when parties need votes across communities.' }],
    perspectives: [{ view: 'Primordial', case: 'Ethnic loyalties run deep and politics must accommodate them.' }, { view: 'Constructed', case: 'Colonial rule and party strategy produced these identities as political forces.' }, { view: 'Political economy', case: 'Ethnic rhetoric often covers a struggle over resources within and between elites.' }],
    refs: ['welsh-ge15', 'fulcrum-ge15', 'alatas-lazy', 'barr', 'milner', 'fc'], related: ['dynamics/ethnic-parties', 'dynamics/political-islam', 'glossary/special-position', 'history/may-1969'], articles: ['3', '11', '153', '160'] },

  { id: 'ethnic-parties', title: 'Ethnic-based political parties', group: 'Identity', updated,
    summary: 'Communal parties built the Alliance. Their decline outside the Malay electorate is one of the largest changes since 2008.',
    sections: [
      { h: 'Origins', p: ['UMNO formed to resist the Malayan Union, the MCA after the Emergency began, and the MIC to represent Indians in the transition from British rule. Attempts at non-communal parties, including Onn Jaafar’s Independence of Malaya Party, lost to an alliance of communal ones.'] },
      { h: 'Uneven decline', p: ['MCA fell from 31 federal seats in 2004 to one in 2018 and two in 2022. MIC fell from nine to one. Chinese and many Indian voters moved to DAP and PKR, which are formally multi-ethnic.', 'Among Malay voters, competition has multiplied between UMNO, PAS, Bersatu and PKR rather than moved beyond Malay-Muslim parties.'] },
      { h: 'Formally open, practically based', p: ['Membership rules do not settle the matter. DAP is open to all but draws most of its support from Chinese voters, and PAS restricts full membership to Muslims rather than to Malays. The useful question is whose votes and whose problems shape a party’s decisions.'] },
    ],
    drivers: [{ factor: 'Colonial segregation', how: 'Communities had separate economies, schools and leaders.' }, { factor: 'Seat allocation inside BN', how: 'Guaranteed communal parties a share of seats.' }, { factor: 'Malapportionment', how: 'Gives rural Malay-majority and Borneo seats more weight.' }],
    perspectives: [{ view: 'Defenders', case: 'Communal parties give minorities a guaranteed voice in cabinet.' }, { view: 'Critics', case: 'They need communal anxiety to survive and leave poor members of every group unheard.' }],
    refs: ['funston', 'crouch', 'saravanamuttu', 'meco-data'], related: ['parties/umno', 'parties/mca', 'parties/mic', 'parties/dap', 'dynamics/race-religion'] },

  { id: 'patronage', title: 'Patronage and political networks', group: 'Money and influence', updated,
    summary: 'Access to office has long meant access to contracts, licences, posts and development funds. Those ties hold parties together and weaken institutions.',
    sections: [
      { h: 'How it developed', p: ['The New Economic Policy gave the state a large role in ownership, with sincere redistributive aims. Gomez and Jomo show how privatisation in the 1980s and 1990s channelled opportunities to a small number of connected businesspeople.', 'Gomez’s later work maps government-linked companies held through the finance ministry, state governments and statutory bodies. Board seats in these firms are one currency of politics.'] },
      { h: 'Two scales', p: ['Scholars often separate grand patronage, meaning contracts and concessions for elites, from everyday patronage, meaning help, allocations and small projects at constituency level. Weiss argues that the second is so embedded that parties of every colour practise it. Voters expect an elected representative to solve problems the bureaucracy should handle.'] },
      { h: 'After dominance', p: ['Changes of government did not end the practice. Multi-party cabinets have more partners to satisfy. Unequal constituency funds for government and opposition MPs remain a live complaint.'] },
    ],
    drivers: [{ factor: 'State ownership', how: 'Creates posts and contracts to distribute.' }, { factor: 'Discretionary allocations', how: 'Tie local development to loyalty.' }, { factor: 'Unregulated political finance', how: 'Lets donors buy access unseen.' }, { factor: 'Coalition arithmetic', how: 'Raises the price of small parties.' }],
    perspectives: [{ view: 'Corruption', case: 'Patronage diverts public money and distorts policy.' }, { view: 'Service', case: 'For poorer voters it can be the most responsive part of government.' }, { view: 'Developmental', case: 'Some state-business ties built real capacity. The issue is accountability.' }],
    refs: ['gomezjomo', 'gomez2017', 'weiss2020', 'washida', 'cpi'], related: ['cases/1mdb', 'glossary/patronage', 'glossary/government-linked-company', 'dynamics/political-financing'] },

  { id: 'political-financing', title: 'Political financing', group: 'Money and influence', updated,
    summary: 'Malaysia caps what a candidate may spend but does not require parties to disclose who funds them.',
    sections: [
      { h: 'The gap in the law', p: ['The Election Offences Act 1954 limits candidate spending during the campaign to RM200,000 for a parliamentary seat and RM100,000 for a state seat. Party spending, spending before nomination and the source of donations fall largely outside it.', 'The largest scandal of the past generation, 1MDB, included payments that Najib Razak’s defence described as political donations.'] },
      { h: 'Reform so far', p: ['Proposals have circulated since at least 2015. A Political Financing Bill was in consultation in late 2026, with officials aiming for 2027. Open questions include state funding, corporate donation limits, the independence of the regulator and disclosure that donors might fear.'] },
    ],
    drivers: [{ factor: 'Costly campaigns and party machinery', how: 'Create constant demand for money.' }, { factor: 'Expectation of constituency service', how: 'Makes politicians spend between elections too.' }, { factor: 'No disclosure duty', how: 'Removes the cost of accepting problematic money.' }],
    perspectives: [{ view: 'Reform groups', case: 'Full disclosure, caps and an independent regulator come first.' }, { view: 'Cautious parties', case: 'Opposition donors could face retaliation if named, so public funding should come alongside.' }, { view: 'Sceptics of state funding', case: 'Taxpayers should not support parties they oppose.' }],
    refs: ['n-finance', 'gomez2017', 'weiss2020', 'cpi'], related: ['monitor/political-finance', 'dynamics/patronage', 'glossary/political-financing'] },

  { id: 'dynasties', title: 'Political dynasties', group: 'Money and influence', updated,
    summary: 'Family names are common at the top of most parties, whatever their ideology.',
    sections: [
      { h: 'The pattern', p: ['Three prime ministers have been closely related: Abdul Razak was Hussein Onn’s brother-in-law and Najib Razak’s father, and Hussein was the son of UMNO’s founder. The Mahathir, Anwar, Lim, Karpal and Nik Aziz families have each had more than one member in elected office.', 'PKR elected Nurul Izzah Anwar as deputy president in May 2025 over Rafizi Ramli while her father was president and prime minister. Supporters pointed to her own long record in the party. Critics saw a conflict with Reformasi’s message.'] },
      { h: 'Why it persists', p: ['Name recognition, donor networks and party loyalty are inherited assets. Party elections with small or managed electorates favour insiders. Dynasties are common in other democracies as well, including Japan, India and the Philippines, so the Malaysian case is notable but not unusual.'] },
    ],
    drivers: [{ factor: 'Name recognition', how: 'Lowers the cost of campaigning.' }, { factor: 'Centralised candidate selection', how: 'Leaves choice to party leaders.' }, { factor: 'Sympathy and sacrifice', how: 'Families of jailed or deceased leaders inherit moral standing.' }],
    perspectives: [{ view: 'Critical', case: 'Dynasties narrow opportunity and blunt accountability.' }, { view: 'Permissive', case: 'Voters are free to reject them. Barring relatives would itself be unfair.' }],
    refs: ['weiss2020', 'dettman', 'n-rafizi'], related: ['leaders/najib', 'leaders/anwar', 'leaders/hussein', 'parties/pkr'] },

  { id: 'civil-society', title: 'Civil society and NGOs', group: 'Citizens', updated,
    summary: 'Movements outside Parliament have repeatedly set the agenda that parties later adopted.',
    sections: [
      { h: 'A long tradition', p: ['Trade unions, student groups, women’s organisations and religious movements shaped politics before and after independence. Consumer, environmental and human rights groups such as Aliran and Suaram kept independent criticism alive during the 1980s and 1990s.', 'The Joint Action Group for Gender Equality and its member organisations drove the Domestic Violence Act 1994 and later reforms.'] },
      { h: 'From Reformasi to Bersih', p: ['Weiss argues that cooperation among NGOs and parties during Reformasi built trust that later made opposition coalitions possible. Bersih, which began as an electoral reform coalition, held mass rallies from 2007 and turned technical election rules into popular issues.', 'Civil society is not all liberal. Malay rights and Islamic organisations such as Perkasa, Isma and ABIM have mobilised at scale for very different goals.'] },
      { h: 'Current conditions', p: ['Registration rules, sedition and communications offences still constrain groups. The Peaceful Assembly Act has been applied more lightly since the Federal Court’s 2025 ruling against criminalising failure to give notice.'] },
    ],
    drivers: [{ factor: 'Closed formal channels', how: 'Push grievances into movements.' }, { factor: 'Online media', how: 'Cuts the cost of organising.' }, { factor: 'Elite splits', how: 'Open space for activists to find allies.' }],
    perspectives: [{ view: 'Democratic', case: 'Civil society builds the habits and trust that competition needs.' }, { view: 'Sceptical', case: 'Urban, English-speaking NGOs can be unrepresentative.' }, { view: 'Co-optation', case: 'Activists who enter government may lose their independence.' }],
    refs: ['weiss2006', 'khoo', 'dettman', 'fh', 'n-paa'], related: ['history/bersih-2007', 'history/reformasi-1998', 'glossary/civil-society'], articles: ['10'] },

  { id: 'youth', title: 'Youth participation', group: 'Citizens', updated,
    summary: 'Voting at 18 and automatic registration added more than six million names to the roll between 2018 and 2022.',
    sections: [
      { h: 'The rules changed', p: ['Parliament voted unanimously in July 2019 to lower the voting age from 21 to 18 and introduce automatic registration. The change took effect in December 2021. The electorate rose from 14.9 million in 2018 to 21.2 million in 2022. New names included older people who had never registered, not only the young.'] },
      { h: 'What young voters did', p: ['There was no single youth vote. Analyses of polling streams suggest many young Malays favoured Perikatan Nasional in 2022, while young non-Malays leaned to Pakatan Harapan. Social media, TikTok above all, played a visible part.', 'MUDA, founded as a youth party, won one seat in 2022 and has struggled since. That suggests young voters do not choose parties by age.'] },
      { h: 'Beyond the ballot', p: ['Students regained space for political activity after amendments to the Universities and University Colleges Act in 2012, 2019 and 2024. Many young Malaysians take part through campaigns, volunteering and online debate instead of party membership.'] },
    ],
    drivers: [{ factor: 'Automatic registration', how: 'Removes the largest barrier to a first vote.' }, { factor: 'Jobs, housing and wages', how: 'Rank high among concerns of young people in surveys.' }, { factor: 'Short video', how: 'Rewards emotion, personality and speed.' }],
    perspectives: [{ view: 'Optimistic', case: 'A larger, younger electorate loosens old party loyalties.' }, { view: 'Cautious', case: 'Loose loyalty also means volatility and exposure to disinformation.' }],
    refs: ['meco-data', 'welsh-ge15', 'fulcrum-muda', 'merdeka', 'tapsell'], related: ['parties/muda', 'dynamics/electoral-behaviour', 'dynamics/media-freedom', 'history/undi18-2019'], articles: ['119'] },

  { id: 'electoral-behaviour', title: 'Electoral behaviour', group: 'Citizens', updated,
    summary: 'Why Malaysians vote as they do: identity, performance, region, candidate and constituency service all matter, in different proportions.',
    sections: [
      { h: 'Four arenas, not one swing', p: ['Ostwald and Oliver argue that elections are fought in four regional arenas: the diverse and urban west coast, the Malay heartland of the north and east, Sabah and Sarawak. Party competition differs in each. A national swing figure can mislead.'] },
      { h: 'What moves votes', p: ['Pepinsky’s study of the 2013 election finds that ethnicity and urbanisation both predicted support for BN, and that neither can be reduced to the other. Economic performance and scandal matter too: the 2018 result followed years of public anger over GST and 1MDB.', 'Turnout shapes outcomes as well. It was 82% in 2018 and about 74% in 2022, on a much larger roll. State polls in 2026 ranged from 52% in Sarawak to 73% in Negeri Sembilan.'] },
      { h: 'Reading the data with care', p: ['No official record says how any community voted. Claims about ethnic voting infer individual choices from polling-stream or area totals. That is a reasonable method with known limits, called the ecological inference problem.'] },
    ],
    drivers: [{ factor: 'Identity', how: 'Shapes which parties feel plausible.' }, { factor: 'Economic judgement', how: 'Rewards or punishes incumbents.' }, { factor: 'Candidate and service', how: 'Matters more in smaller, rural seats.' }, { factor: 'Number of candidates', how: 'Multi-cornered contests lower the share needed to win.' }],
    perspectives: [{ view: 'Sociological', case: 'Group membership shapes the vote.' }, { view: 'Rational choice', case: 'Voters weigh benefits and punish failure.' }, { view: 'Clientelist', case: 'Local help and relationships decide many rural seats.' }],
    refs: ['ostwald2020', 'pepinsky2015', 'welsh-ge15', 'meco-data', 'rsis-malay'], related: ['elections', 'dynamics/urban-rural', 'glossary/swing-voter'] },

  { id: 'urban-rural', title: 'Urban–rural political divides', group: 'Citizens', updated,
    summary: 'City and countryside vote differently, and a rural vote often carries more weight.',
    sections: [
      { h: 'The weight of a vote', p: ['At GE15 the largest seat, Bangi, had 303,430 voters. The smallest, Igan in Sarawak, had 28,290. A vote in Igan carried roughly eleven times the weight. The 1957 Constitution limited such gaps to about 15%. Amendments in 1962 and 1973 loosened the limit, then removed it.'] },
      { h: 'Place or population?', p: ['Rural seats have higher shares of Malay, Bumiputera and older voters, so an urban–rural gap may partly reflect ethnicity and age. Scholars disputed this after 2013. Pepinsky’s analysis found that both ethnicity and urbanisation mattered, and that neither explained the other away. The two should be tested together.'] },
      { h: 'What rural voters weigh', p: ['Access to roads, clinics, land schemes and commodity prices gives the state a large presence in rural life. Migration complicates the picture: many voters live in the Klang Valley and vote in their home town.'] },
    ],
    drivers: [{ factor: 'Malapportionment', how: 'Gives rural seats more weight.' }, { factor: 'Development spending', how: 'Makes government visible.' }, { factor: 'Internal migration', how: 'Brings city experience back at election time.' }],
    perspectives: [{ view: 'Fairness', case: 'Unequal seats break the principle of one person, one vote.' }, { view: 'Representation', case: 'Vast interior constituencies are hard to serve and merit extra weight.' }],
    refs: ['ostwald2013', 'pepinsky2015', 'meco-data', 'washida'], related: ['elections', 'glossary/malapportionment', 'glossary/delimitation'], articles: ['113'] },

  { id: 'sabah-sarawak-autonomy', title: 'Sabah and Sarawak’s political autonomy', group: 'Federation', updated,
    summary: 'The Borneo states joined on negotiated terms. Restoring those terms has moved from slogan to central bargaining issue.',
    sections: [
      { h: 'What was agreed', p: ['The Malaysia Agreement 1963 and the Inter-Governmental Committee report promised safeguards on immigration, language, religion, land, finance and representation. In 1976 a constitutional amendment listed Sabah and Sarawak alongside the other states. A 2021 amendment restored the 1963 wording and defined the Federation by reference to MA63.'] },
      { h: 'Why it has leverage now', p: ['Sabah and Sarawak have 56 of 222 seats, or 25%. When no peninsular coalition has a majority, their blocs decide who governs. GPS and the Sabah parties used that position after 2020 to press claims on revenue, petroleum and seats.', 'The two states differ. Sarawak has a dominant state coalition, large reserves and its own oil company, Petros. Sabah has fragmented parties, higher poverty and a constitutional claim to 40% of net federal revenue derived from the state.'] },
      { h: 'Open questions', p: ['Sabah’s 40% claim is before the courts. Petronas and Petros dispute control over gas distribution. Leaders in both states want one-third of parliamentary seats, which would need a two-thirds majority.'] },
    ],
    drivers: [{ factor: 'A hung Parliament', how: 'Turns regional blocs into kingmakers.' }, { factor: 'Oil and gas revenue', how: 'Gives autonomy a clear price.' }, { factor: 'Development gaps', how: 'Sustain the sense of unfair treatment.' }],
    perspectives: [{ view: 'Equal partners', case: 'Malaysia was formed by several territories, not by one absorbing others.' }, { view: 'Federal unity', case: 'All states should be treated alike, with need deciding allocation.' }, { view: 'Local critique', case: 'More money for state elites does not guarantee better services.' }],
    refs: ['ma63', 'cobbold', 'chin', 'yeoh-fed', 'n-40', 'n-swak'], related: ['monitor/sabah-40', 'history/malaysia-1963', 'system/sabah-sarawak', 'parties/pbb', 'ideologies/regionalism'], articles: ['1', '112C', '161E'] },

  { id: 'political-islam', title: 'Political Islam', group: 'Identity', updated,
    summary: 'A field of competing projects, from an Islamic state to Muslim democracy and state-led bureaucratic Islam.',
    sections: [
      { h: 'Several projects, not one', p: ['PAS began in 1951 among ulama linked to UMNO and later made an Islamic state its goal. UMNO answered with Islamic banking, universities and an expanding religious bureaucracy. ABIM, Amanah and PKR’s Muslim leaders describe Islam as a source of justice and good government within a plural democracy.', 'Liow calls the cycle between UMNO and PAS a “piety-trumping” contest that moved the whole political centre.'] },
      { h: 'The legal frame', p: ['Islam is the religion of the Federation under Article 3, and other religions may be practised in peace and harmony. Islamic law is mostly a state matter, applies only to Muslims and is limited by federal law. In 2024 the Federal Court struck down 16 Kelantan syariah criminal provisions in the Nik Elin case because they fell within federal powers.'] },
      { h: 'Electoral reach', p: ['PAS became the largest single party in the Dewan Rakyat in 2022. Observers disagree on why. Some point to rising conservatism, others to anger at UMNO’s scandals, a strong grassroots network or the appeal of a “clean” alternative.'] },
    ],
    drivers: [{ factor: 'UMNO–PAS competition', how: 'Raised the political value of religious credentials.' }, { factor: 'Religious bureaucracy and schools', how: 'Institutionalised state Islam.' }, { factor: 'Corruption scandals', how: 'Increased demand for moral politics.' }],
    perspectives: [{ view: 'Islamist', case: 'Religion provides a complete moral basis for law and government.' }, { view: 'Muslim democrat', case: 'Islam’s aims are justice and welfare, achieved through plural institutions.' }, { view: 'Secular constitutionalist', case: 'The 1957 settlement gave Islam an honoured but limited role.' }],
    refs: ['liow', 'noor', 'fulcrum-amanah', 'barr', 'indira'], related: ['ideologies/political-islam', 'parties/pas', 'parties/amanah', 'glossary/syariah-courts'], articles: ['3', '11', '121'] },

  { id: 'federal-state-tensions', title: 'Federal–state tensions', group: 'Federation', updated,
    summary: 'A federation in form with heavily centralised money. Party differences between levels of government bring the strain into the open.',
    sections: [
      { h: 'Where the money is', p: ['The federal government collects income tax, corporate tax, customs and most petroleum revenue. States rely on land, forests, water and federal grants. Yeoh describes a long centralising trend that includes the end of local elections in the 1960s and the creation of federal agencies alongside state ones.'] },
      { h: 'When different parties rule', p: ['Kelantan under PAS from 1959 to 1978 and again from 1990, Sabah in 1985–94, and Penang and Selangor after 2008 all reported disputes over funds, development agencies or petroleum royalties. PAS-led Terengganu lost direct royalty payments in 2000 and later disputed what it was owed.'] },
      { h: 'Cooperation and conflict', p: ['Governments of different colours also cooperate daily on water, flood relief and infrastructure. Coalition politics adds a new twist: partners at one level can be opponents at another, as in Negeri Sembilan in 2026.'] },
    ],
    drivers: [{ factor: 'Fiscal centralisation', how: 'Leaves states dependent on grants and land sales.' }, { factor: 'Different ruling parties', how: 'Turns administration into partisan dispute.' }, { factor: 'Overlapping agencies', how: 'Blur responsibility.' }],
    perspectives: [{ view: 'Decentralise', case: 'Decisions closer to citizens are more accountable.' }, { view: 'Centralise', case: 'Redistribution among richer and poorer states needs federal control.' }],
    refs: ['yeoh-fed', 'shaw', 'harding', 'iseas-ns'], related: ['system/federal-state', 'dynamics/sabah-sarawak-autonomy', 'monitor/negeri-sembilan', 'glossary/federalism'], articles: ['74', '109'] },

  { id: 'opposition-politics', title: 'Opposition politics', group: 'Power and competition', updated,
    summary: 'From permanent minority to government in waiting, and the uneven rights that shape the job.',
    sections: [
      { h: 'Under dominance', p: ['For half a century opposition parties faced detention laws, limits on assembly and hostile media, yet they kept winning seats and sometimes states. Levitsky and Way call such regimes competitive authoritarian: elections are real but unfair.'] },
      { h: 'Coalition problem', p: ['The central difficulty was joining parties that disagreed on Islam and ethnic policy. Gagasan Rakyat in 1990, Barisan Alternatif in 1999 and Pakatan Rakyat from 2008 to 2015 each broke on those questions. Pakatan Harapan succeeded in 2018 after joining with former UMNO leaders.'] },
      { h: 'Rights and role now', p: ['The Leader of the Opposition is recognised in standing orders and receives a ministerial-level allowance. Equal constituency funding remains disputed. Hamzah Zainudin has held the post since 2022 and was reconfirmed in 2026 after leaving Bersatu.', 'If BN completes its withdrawal, the size and shape of the opposition will change. Whether it would sit with PN is not known.'] },
    ],
    drivers: [{ factor: 'Uneven access to money and media', how: 'Raises the cost of opposition.' }, { factor: 'Control of state governments', how: 'Offers a base and a record to campaign on.' }, { factor: 'Elite defections', how: 'Bring networks and voters.' }],
    perspectives: [{ view: 'Westminster ideal', case: 'A strong opposition is an institution to be funded and protected.' }, { view: 'Pragmatic', case: 'Opposition parties also trade principle for access, so rules matter more than virtue.' }],
    refs: ['levitsky', 'case', 'dettman', 'weiss2006', 'n-wawasan'], related: ['ideologies/authoritarianism', 'monitor/pn-realignment', 'glossary/opposition', 'glossary/competitive-authoritarianism'] },

  { id: 'media-freedom', title: 'Media freedom and political communication', group: 'Citizens', updated,
    summary: 'Party-owned newspapers once set the agenda. Now platforms do, while the laws used against speech remain.',
    sections: [
      { h: 'Ownership and licences', p: ['The Printing Presses and Publications Act 1984 gives the home minister power over permits. For decades UMNO, the MCA and related companies held major newspapers and broadcasters. George describes the result as calibrated control: enough pressure to discipline, not enough to provoke.', 'Online outlets such as Malaysiakini used a promise not to censor the internet, made in the 1990s, to widen debate.'] },
      { h: 'The present', p: ['RSF ranked Malaysia 95th of 180 in 2026, down from 88th a year earlier. A Malaysian Media Council, long sought by journalists, was created by law in 2025. The Communications and Multimedia Act, the Sedition Act and licensing of large platforms continue to draw criticism.'] },
      { h: 'Campaigning by phone', p: ['WhatsApp shaped 2018, and TikTok was prominent in 2022. Tapsell argues that social media lets opposition messages travel but also spreads polarising content. Paid commentators, known as cybertroopers, have been reported across parties.'] },
    ],
    drivers: [{ factor: 'Licensing and speech laws', how: 'Encourage self-censorship.' }, { factor: 'Ownership', how: 'Ties editorial lines to politics.' }, { factor: 'Falling advertising income', how: 'Weakens independent newsrooms.' }, { factor: 'Platform algorithms', how: 'Reward outrage and speed.' }],
    perspectives: [{ view: 'Free expression', case: 'Speech laws should be repealed or narrowed to incitement.' }, { view: 'Regulatory', case: 'A diverse society needs limits on content about race, religion and royalty, the so-called 3R.' }, { view: 'Platform accountability', case: 'The larger threat is private and commercial, not only the state.' }],
    refs: ['george', 'rsf', 'tapsell', 'fh', 'n-foi'], related: ['monitor/foi', 'glossary/sedition', 'dynamics/civil-society'], articles: ['10'] },

  { id: 'institutional-reform', title: 'Institutional reform', group: 'Governance', updated,
    summary: 'The shared vocabulary of every government since 2018: limit executive power, strengthen Parliament, protect prosecutors and judges.',
    sections: [
      { h: 'What has been done', p: ['Since 2018 Malaysia has lowered the voting age, restricted party-hopping, removed the mandatory death penalty, set up more select committees and passed a Parliamentary Services Act that gives Parliament control over its own staff.'] },
      { h: 'What is unfinished', p: ['A bill to cap the prime minister’s tenure at ten years failed by two votes on 2 March 2026. The amendment to separate the attorney general from the public prosecutor had its first reading in February 2026 and was not passed by year end. A Freedom of Information Bill went to a select committee in August 2026.'] },
      { h: 'Why reform stalls', p: ['Rules that limit governments are most attractive in opposition. Constitutional change needs 148 votes in the Dewan Rakyat, so it depends on cross-party deals that are hard to hold together. If BN’s exit is completed, the government will no longer have two-thirds by itself.'] },
    ],
    drivers: [{ factor: 'Crises', how: 'Create short windows for change.' }, { factor: 'Two-thirds rule', how: 'Requires cooperation across blocs.' }, { factor: 'Incumbent incentives', how: 'Make leaders reluctant to limit themselves.' }],
    perspectives: [{ view: 'Institutions first', case: 'Better rules restrain bad leaders and protect good ones.' }, { view: 'Politics first', case: 'Rules work only when voters and parties defend them.' }, { view: 'Livelihoods first', case: 'Many voters rank prices and wages above institutional design.' }],
    refs: ['n-term', 'n-agpp', 'n-agpp7', 'n-foi', 'ideas'], related: ['monitor/pm-term-limit', 'monitor/ag-pp-separation', 'monitor/foi', 'learn/governance-reform'], articles: ['43', '49A', '145', '159'] },

  { id: 'public-trust', title: 'Public trust and legitimacy', group: 'Governance', updated,
    summary: 'Legitimacy has several sources here: elections, economic results, the monarchy, religion and the law. They do not always agree.',
    sections: [
      { h: 'Sources of legitimacy', p: ['BN relied on elections and on performance: growth, services and stability. When growth slowed or scandal grew, performance became harder to claim. Since 2020 the monarchy’s role in appointing prime ministers has given the palace a more visible part in settling disputes.'] },
      { h: 'What the numbers say', p: ['Merdeka Center reported in December 2026 that 56% approved of Anwar’s performance as prime minister and 57% were satisfied with the federal government. Fieldwork ended on 5 December, before BN’s announcement.', 'Transparency International scored Malaysia 52 of 100 in its 2025 Corruption Perceptions Index, up from 50. Freedom House rated it Partly Free with 53 of 100. These indices measure expert or business perceptions as well as conditions, and small annual changes should not be over-read.'] },
      { h: 'Trust is specific', p: ['People can trust a doctor, a court or the election result while distrusting politicians. Surveys that ask only about “the government” hide those differences.'] },
    ],
    drivers: [{ factor: 'Cost of living', how: 'Colours every other judgement.' }, { factor: 'High-profile cases', how: 'Test whether the law applies equally.' }, { factor: 'Mid-term changes of government', how: 'Raise doubts about whether votes count.' }],
    perspectives: [{ view: 'Procedural', case: 'Fair process creates legitimacy.' }, { view: 'Performance', case: 'Results do.' }, { view: 'Traditional', case: 'Monarchy and religion provide continuity when politicians fail.' }],
    refs: ['n-poll', 'cpi', 'fh', 'vdem', 'wb'], related: ['glossary/political-legitimacy', 'dynamics/institutional-reform', 'cases/1mdb'] },

  { id: 'foreign-policy', title: 'Geopolitics and foreign policy', group: 'Governance', updated,
    summary: 'A trading nation between larger powers. Malaysia hedges, works through ASEAN and speaks loudly on Palestine.',
    sections: [
      { h: 'Continuity', p: ['Malaysia moved from a pro-Western stance under Tunku to non-alignment under Razak, who opened relations with China in 1974. Kuik describes its approach to China as hedging: deep trade and quiet diplomacy combined with security ties elsewhere.', 'China has been the largest trading partner for well over a decade. The two countries have overlapping claims in the South China Sea, where Malaysia prefers discreet diplomacy.'] },
      { h: 'Trade pressure from Washington', p: ['Malaysia and the United States signed an Agreement on Reciprocal Trade in October 2025 during the ASEAN summit in Kuala Lumpur. After a United States Supreme Court ruling on tariffs, a Malaysian minister said in March 2026 that the agreement no longer applied. By June it had not been ratified.'] },
      { h: 'Domestic roots', p: ['Support for Palestine unites parties that agree on little else. Trade dependence limits how far any government can move, whatever its rhetoric.'] },
    ],
    drivers: [{ factor: 'Trade dependence', how: 'Makes openness a national interest.' }, { factor: 'ASEAN', how: 'Gives a middle-sized state a larger voice.' }, { factor: 'Muslim opinion', how: 'Shapes positions on Palestine and Gaza.' }, { factor: 'Great-power rivalry', how: 'Narrows room for ambiguity.' }],
    perspectives: [{ view: 'Hedging', case: 'Ambiguity protects autonomy.' }, { view: 'Critics of quiet diplomacy', case: 'It fails to deter Chinese coastguard activity in Malaysian waters.' }, { view: 'Values', case: 'Principle on Palestine should extend to other human rights questions.' }],
    refs: ['kuik', 'isis', 'n-art', 'n-artvoid'], related: ['monitor/us-trade', 'leaders/razak', 'glossary/hedging', 'glossary/non-alignment'] },
]
