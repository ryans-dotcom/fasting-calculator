// Prompts added by scripts/generate-prompts.mjs (the "Dicta new prompts" GitHub Action).
// Append-only: never delete or reorder entries — retire one by adding `retired: 'YYYY-MM-DD'`.
// Each entry goes live on its `added` date (America/New_York).
export default [
  {
    "id": "immigration-statuses",
    "subject": "Immigration Law",
    "prompt": "Name a U.S. visa category or immigration status",
    "learn": "U.S. immigration law (mainly the Immigration and Nationality Act of 1952) separates nonimmigrant visas for temporary stays, like F-1 students and H-1B workers, from immigrant status, meaning lawful permanent residence or a green card. Humanitarian protections include asylum, refugee status, TPS and the U and T visas for crime and trafficking victims.",
    "answers": "\n1 Green card (lawful permanent resident) | green card | lawful permanent resident | permanent resident | lpr | permanent residency\n1 H-1B (specialty occupation worker) | h1b | specialty occupation\n1 F-1 (student) | f1 | student visa\n1 B-2 (tourist) | b2 | tourist visa | visitor visa | b1 b2\n1 Asylum | asylee\n2 Refugee status\n2 J-1 (exchange visitor) | j1 | exchange visitor\n2 K-1 (fiancé(e)) | k1 | fiance visa | fiancee visa\n2 Temporary Protected Status | tps\n2 DACA | deferred action for childhood arrivals | dreamers | dreamer\n2 Diversity visa (green card lottery) | diversity visa | green card lottery | visa lottery | dv lottery\n2 U.S. citizenship by naturalization | naturalization | naturalized citizen | citizenship\n3 L-1 (intracompany transferee) | l1 | intracompany transferee\n3 O-1 (extraordinary ability) | o1 | extraordinary ability\n3 TN (USMCA professional) | tn | nafta visa | usmca professional\n3 E-2 (treaty investor) | e2 | treaty investor\n3 EB-5 (immigrant investor) | eb5 | immigrant investor | investor green card\n3 U visa (crime victims) | u\n3 T visa (trafficking victims) | t\n3 Visa Waiver Program (ESTA) | visa waiver program | esta | visa waiver\n3 H-2A (seasonal agricultural worker) | h2a | agricultural worker\n3 H-2B (seasonal non-agricultural worker) | h2b\n4 E-1 (treaty trader) | e1 | treaty trader\n4 E-3 (Australian specialty occupation) | e3\n4 P-1 (athletes and entertainers) | p1\n4 R-1 (religious worker) | r1 | religious worker\n4 M-1 (vocational student) | m1 | vocational student\n4 Humanitarian parole | parole | parole in place\n4 Special Immigrant Juvenile Status | sijs\n4 Conditional permanent resident | conditional residence | conditional green card\n4 EB-1 (priority workers) | eb1\n4 EB-2 National Interest Waiver | eb2 | national interest waiver | niw\n5 Withholding of removal | withholding\n5 Convention Against Torture protection | cat protection | cat relief | deferral of removal\n5 H-1B1 (Chile and Singapore) | h1b1\n5 Q-1 (cultural exchange) | q1\n5 I visa (foreign media) | i | media visa | journalist visa\n5 A visa (diplomats) | a | diplomatic visa | a1 | a2\n5 G visa (international organizations) | g | g4\n5 S visa (witnesses and informants) | s\n5 VAWA self-petition | vawa\n",
    "source": "claude",
    "ignore": [
      "visa",
      "status"
    ],
    "added": "2026-12-01"
  },
  {
    "id": "torts-defamation-defenses",
    "subject": "Torts",
    "prompt": "Name a defense to a defamation claim",
    "learn": "Truth is a complete defense to defamation in the U.S., and substantial truth is enough. Privileges protect statements made in courtrooms and legislatures (absolute) or in settings like fair reports and common-interest communications (qualified). For public figures, the plaintiff must prove actual malice (New York Times v. Sullivan, 1964).",
    "answers": "\n1 Truth | justification | it was true\n1 Opinion | statement of opinion | pure opinion\n2 Absolute privilege\n2 Qualified privilege | conditional privilege\n2 Consent\n2 Substantial truth\n2 No actual malice | actual malice | lack of actual malice | new york times v sullivan :: For public officials and public figures\n3 Fair report privilege | fair and accurate report\n3 Fair comment | fair comment and criticism\n3 Statute of limitations | limitations | time bar\n3 Anti-SLAPP statute | anti slapp | slapp | anti slapp motion\n3 Section 230 | 230 | communications decency act | cda 230 :: Protects online platforms hosting others' content\n3 Rhetorical hyperbole | hyperbole | parody | satire\n3 Litigation privilege | judicial proceedings privilege\n4 No publication | lack of publication | not published\n4 Not of and concerning the plaintiff | of and concerning | not about the plaintiff\n4 Legislative privilege | speech or debate\n4 Common interest privilege | shared interest\n4 Retraction statute | retraction | correction :: Limits damages in many states\n4 Innocent dissemination | innocent distributor | distributor defense\n4 Honest opinion :: England & Wales, Defamation Act 2013 s.3\n4 Public interest defence | reynolds privilege | responsible journalism :: England & Wales, Defamation Act 2013 s.4\n5 Libel-proof plaintiff doctrine | libel proof\n5 Incremental harm doctrine\n5 Neutral reportage\n5 Wire service defense\n5 Single publication rule\n5 Self-defense privilege | reply privilege | right of reply\n",
    "source": "claude",
    "ignore": [
      "defense",
      "defence",
      "privilege"
    ],
    "added": "2026-12-01"
  }
]
