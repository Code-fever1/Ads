export type DeskSection = { heading: string; paragraphs: string[] };
export type DeskFaq = { question: string; answer: string };
export type DeskTerm = { term: string; definition: string };

export type DeskPage = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  kicker: string;
  summary: string;
  sections: DeskSection[];
  terms?: DeskTerm[];
  faqs?: DeskFaq[];
};

const notLive =
  "Lotbook does not sell this product. The page defines the term so a reader can tell a licensed market from a pitch. Nothing here is a ticket, a price, or an invitation to stake money.";

export const pages: DeskPage[] = [
  {
    slug: "legal-status",
    title: "Legal status for lottery and betting",
    h1: "Legal approvals are still open",
    description:
      "Lotbook is not a licensed lottery or bookmaker. The site stays a reference until lottery and betting approvals exist, and it takes no wagers in the meantime.",
    kicker: "Status",
    summary: "What “not live” means, and what a real approval would have to cover.",
    sections: [
      {
        heading: "Still finding the legal approvals",
        paragraphs: [
          "Lotbook is still finding its approvals under the legal rules that apply to lottery and betting. The site will be live only after those approvals exist. Until that day, these pages are a reference desk. They do not open an account, sell a ticket, or accept a stake.",
          "A public web page is not a license. Lottery draws and sports betting are regulated country by country, and often state by state. An operator usually needs a named license, age checks, a geolocation rule, a way to keep minors out, and rules for advertising. Lotbook has none of those permissions today, so it offers none of those products.",
        ],
      },
      {
        heading: "What this site is allowed to do now",
        paragraphs: [
          "We can define words: lottery, betting, odds, jackpot, parlay, raffle, keno, bingo, tote, and the rest of the cluster. We can say who normally runs each product, and we can say that we are not that party. We can point adults toward problem-gambling helplines.",
          "We cannot quote a live board, rank “best betting sites,” take a deposit, or pass a reader to an offshore book. Those would be a product. This folder is not a product.",
        ],
      },
      {
        heading: "What “live soon” does not mean",
        paragraphs: [
          "There is no countdown and no soft launch. “Soon” means after a real approval, not after a redesign. If a license is later granted, the page that offers a product will name the license holder, the territory, and the age line. Until that sentence exists, assume the answer is no.",
          "This page is not legal advice. A reader who wants to know whether a ticket or a bet is lawful where they sit should read that place’s own regulator, not a publisher’s glossary.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I buy a lottery ticket or place a bet on Lotbook?",
        answer:
          "No. Lotbook is not live. It does not sell tickets, accept wagers, or open player accounts while legal approvals are still open.",
      },
      {
        question: "Does publishing these pages mean lottery and betting are legal everywhere?",
        answer:
          "No. Rules differ by country and often by state. An English-language explanation is not permission to play.",
      },
    ],
  },
  {
    slug: "lottery",
    title: "What a lottery is",
    h1: "A lottery is a licensed draw, not a website slogan",
    description:
      "A lottery sells chances in a draw and pays prizes from ticket sales. Lotbook explains the idea and does not sell lottery tickets.",
    kicker: "Lottery",
    summary: "Draw games, instant tickets, and why the operator is never this site.",
    sections: [
      {
        heading: "The plain definition",
        paragraphs: [
          "A lottery is a game of chance in which people buy a chance, a draw produces winning numbers or symbols, and prizes are paid from the pool of sales after the organizer’s costs and any required public share. The buyer is not playing against a bookmaker’s opinion of a match. The buyer is buying a chance in a draw.",
          "Common shapes are scheduled draws, instant or scratch tickets, and raffle-style numbered tickets. The rules of the draw — how many numbers, whether a bonus ball exists, what share of sales becomes the prize — are set by the operator’s license, not by a blog post.",
          notLive,
        ],
      },
      {
        heading: "Who is allowed to run one",
        paragraphs: [
          "In many places the lottery is a state or national body. In others a private company can run draws only with a license. Selling tickets across a border, or selling them through an unofficial courier, can be restricted even when a domestic lottery is legal. Lotbook does not operate a courier and does not tell readers how to route around a ban.",
          "The odds of a top prize are long on purpose. No number pattern, birthday set, or “hot” list changes a fair draw. Sharing a ticket with other people changes how a prize would be split. It does not make the ticket more likely to win.",
        ],
      },
      {
        heading: "What Lotbook will not pretend",
        paragraphs: [
          "We do not publish today’s winning numbers, because we are not the drawing body and a stale number helps no one. We do not list jackpot cash amounts as if they were an offer. When the desk is only a reference, the honest jackpot line is: there is no jackpot here.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Lotbook a lottery operator?",
        answer:
          "No. Lotbook explains how lotteries work. It does not sell tickets or run draws.",
      },
    ],
  },
  {
    slug: "online-lottery",
    title: "Online lottery, without a ticket booth",
    h1: "Online lottery is the same draw, sold on a screen",
    description:
      "Online lottery means a licensed seller offers draw or instant tickets over the internet. Lotbook describes that market and sells nothing.",
    kicker: "Online lottery",
    summary: "Accounts, age checks, and why a coupon site is not a lottery.",
    sections: [
      {
        heading: "What changes online",
        paragraphs: [
          "An online lottery is not a new kind of chance. It is a licensed way to buy the same kind of ticket through a website or app. The draw is still run by the lottery. The screen is only the counter. A serious seller checks age, checks that the buyer is in a place where that ticket may be sold, and keeps a record of the ticket.",
          "Payment, identity, and location rules are part of the license. They are not optional extras a publisher can skip. Lotbook has no checkout, so those checks are not relevant here yet. They would be the first thing a real product would have to show.",
          notLive,
        ],
      },
      {
        heading: "Resellers and “we buy it for you”",
        paragraphs: [
          "Some businesses offer to purchase a ticket in a legal lottery on a customer’s behalf. Whether that is allowed depends on both the lottery’s rules and the customer’s local law. Lotbook does not provide that service and does not list firms that do. If the only pitch is a higher jackpot with no named license, treat it as advertising, not as a ticket.",
        ],
      },
    ],
  },
  {
    slug: "betting",
    title: "What betting means",
    h1: "Betting is a stake on an uncertain outcome",
    description:
      "Betting means risking a stake at a stated price on something that has not been decided. Lotbook defines the word and accepts no bets.",
    kicker: "Betting",
    summary: "Stake, price, and the three common market shapes.",
    sections: [
      {
        heading: "Stake, price, and result",
        paragraphs: [
          "A bet is an agreement to risk a stake on an outcome that is still uncertain, at a price fixed by the rules of that market. If the selection wins under those rules, the stake is returned with winnings. If it loses, the stake is lost. If the market is void — the event is cancelled, for example — a licensed book usually returns the stake. The exact void rules belong to the operator’s terms.",
          "People use betting, wager, and stake for the same idea. A sportsbook or bookmaker sets prices and accepts the other side. A pool gathers stakes and splits the prize among winners. An exchange lets customers take opposite sides and charges a commission. Those are different products. Lotbook is none of them.",
          notLive,
        ],
      },
      {
        heading: "What a reference page will not do",
        paragraphs: [
          "We do not publish picks, “locks,” or banker selections. A page that tells you what to bet is a tipster, and a tipster can be wrong every week. We also do not explain how to hide a bet from a local ban, use another person’s account, or move money through a third country. Those are not glossary entries. They are ways to break rules.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I place a bet with Lotbook?",
        answer:
          "No. Lotbook is a reference. It has no sportsbook, no account balance, and no bet slip.",
      },
    ],
  },
  {
    slug: "sports-betting",
    title: "Sports betting terms, not a sportsbook",
    h1: "Sports betting prices a match, it does not play it",
    description:
      "Sports betting is wagering on sporting results at a bookmaker’s prices. Lotbook explains moneyline, spread, and totals without offering a sportsbook.",
    kicker: "Sports betting",
    summary: "The three prices people meet first, and why this desk posts none of them.",
    sections: [
      {
        heading: "The usual markets",
        paragraphs: [
          "Sports betting is betting applied to a game, a race, a tournament, or a player statistic. The three markets readers meet first are the moneyline (which side wins), the point spread or handicap (who wins after a fictional head start), and the total (whether the combined score lands over or under a number). Each is a separate bet. Winning the moneyline does not mean the spread won.",
          "Prices exist before the event and, at many licensed books, during it. In-play prices move because the match moves. That is a product feature of a sportsbook. Lotbook does not stream a match and does not update a price.",
          notLive,
        ],
      },
      {
        heading: "Futures, props, and teasers in one pass",
        paragraphs: [
          "A futures bet is on a result that is decided later, such as a champion. A proposition bet, or prop, is on something other than the final score, such as a player’s count of an action. A teaser adjusts the spread or total in the bettor’s favor and pays a shorter price. None of these are available here. Naming them is so a reader can recognize the product, not so they can build a slip on this site.",
          "Match-fixing and the use of inside information are crimes in serious sporting markets. This desk will not discuss how to spot a fix in order to bet it, or how to get information a league has not published.",
        ],
      },
    ],
  },
  {
    slug: "odds-and-lines",
    title: "How betting odds and lines are read",
    h1: "Odds are a price, and the line is the market",
    description:
      "Decimal, fractional, and American odds are three ways to write a betting price. Lotbook shows a hypothetical example and posts no live lines.",
    kicker: "Odds",
    summary: "One worked example, clearly marked as not a real market.",
    sections: [
      {
        heading: "Three notations, one price",
        paragraphs: [
          "Decimal odds, fractional odds, and American odds are three writings of the same idea. A hypothetical even-money price can be written as 2.00 decimal, 1/1 fractional, or +100 American. In that example, a winning stake is matched by the same amount in winnings, and the stake itself is returned. A price of 3.00 decimal is 2/1 or +200 in the same hypothetical: two units of winnings for one unit staked, plus the stake back.",
          "Shorter prices, such as 1.50 decimal or −200 American, pay less because the selection is treated as more likely. Longer prices pay more because the selection is treated as less likely. The price is not a promise that the event will happen.",
          notLive,
        ],
      },
      {
        heading: "The book’s margin",
        paragraphs: [
          "If you add the implied chances of every side in a market, a bookmaker’s board usually comes to more than 100 percent. The extra is the overround, also called the juice or the vigorish. It is how a fixed-odds book, as a business, expects to keep a margin if its prices are accurate. A pool has no juice of that kind; the organizer takes a commission out of the pot instead.",
          "The numbers above are a classroom example. They are not a line on a named team, and they are not an offer from Lotbook.",
        ],
      },
    ],
    faqs: [
      {
        question: "Are the odds on this page live?",
        answer:
          "No. Any figure on Lotbook is a hypothetical used to explain notation. There is no live line and no bet at that price.",
      },
    ],
  },
  {
    slug: "jackpots",
    title: "Jackpots and lottery draws",
    h1: "A jackpot is the top prize of a draw, not a balance on this site",
    description:
      "A jackpot is the headline prize of a lottery or similar draw. Lotbook explains rollovers and shared prizes and advertises no jackpot of its own.",
    kicker: "Jackpots",
    summary: "Rollovers, shared wins, and why no figure on this site is for sale.",
    sections: [
      {
        heading: "What the word covers",
        paragraphs: [
          "In lottery talk, the jackpot is the largest prize tied to a draw, often the prize for matching every number. If nobody wins, some games add the unclaimed top prize to a later draw. That is a rollover. The advertised figure can be an estimate of a future annuity, a cash value, or a pari-mutuel pool that changes with sales. The license says which.",
          "Two tickets with the same winning line usually share the prize. A syndicate that agreed in writing to share a ticket shares whatever that ticket wins, including nothing. A verbal promise in a group chat is a poor substitute for the operator’s record of who owns the ticket.",
          notLive,
        ],
      },
      {
        heading: "Taxes and headlines",
        paragraphs: [
          "Some countries tax prizes. Some do not. Some tax the seller, not the winner. Lotbook will not guess a reader’s tax. A headline that says “billions” is marketing from the lottery that is actually selling the ticket. Repeat that headline here, and it would look like our offer. It is not.",
        ],
      },
    ],
  },
  {
    slug: "raffles-and-sweepstakes",
    title: "Raffles and sweepstakes",
    h1: "Raffles and sweepstakes are prize draws with extra legal traps",
    description:
      "Raffles sell a numbered chance; sweepstakes often advertise a prize with extra rules such as no purchase necessary. Lotbook runs neither.",
    kicker: "Raffles",
    summary: "How these draws differ from a state lottery, in plain language.",
    sections: [
      {
        heading: "Raffle",
        paragraphs: [
          "A raffle sells a ticket with a number, draws a number, and gives a prize to the holder of the matching ticket. Charities and clubs run raffles in many countries, usually inside a ticket limit, a registration rule, or a ban on public advertising. A raffle can be a small lottery in the eyes of the law even when the organizer thinks of it as a fundraiser.",
          notLive,
        ],
      },
      {
        heading: "Sweepstakes",
        paragraphs: [
          "A sweepstakes is a prize promotion. In some countries, especially the United States, a lawful sweepstakes is expected to offer a free way to enter, so the prize is not tied only to a purchase. If the only way in is to pay, regulators may call it a lottery, which private businesses often cannot run. Lotbook is not sponsoring a prize, not collecting entries, and not judging a winner.",
          "Social-casino apps and “sweepstakes casinos” use this vocabulary to sell play without calling it gambling. Whether that label survives contact with a regulator is a legal question, not a design question. This site does not offer that model.",
        ],
      },
    ],
  },
  {
    slug: "keno-and-bingo",
    title: "Keno and bingo",
    h1: "Keno and bingo are number games with their own licenses",
    description:
      "Keno draws numbers against a marked slip. Bingo completes a pattern on a card. Lotbook explains both and operates neither.",
    kicker: "Keno and bingo",
    summary: "Fast draws and card patterns, still not a product on this domain.",
    sections: [
      {
        heading: "Keno",
        paragraphs: [
          "Keno asks the player to mark a small set of numbers. The game then draws a larger set. Prizes depend on how many marks match, and on the pay table for that bet size. Draws can be frequent. Frequency does not make the game a skill. Each draw is still chance, and the pay table is built so the game keeps a margin over time.",
          notLive,
        ],
      },
      {
        heading: "Bingo",
        paragraphs: [
          "Bingo gives each player a card of numbers. A caller draws numbers. The first card to complete a published pattern wins. Paper halls, licensed online rooms, and charity nights are different regulatory objects. A pattern printed on a card is not a system. Lotbook does not host a room, sell cards, or call numbers.",
        ],
      },
    ],
  },
  {
    slug: "parlays",
    title: "Parlays, accumulators, and teasers",
    h1: "A parlay wins only if every leg wins",
    description:
      "A parlay, also called an accumulator, ties two or more selections into one bet. Lotbook explains the structure and offers no parlay slip.",
    kicker: "Parlays",
    summary: "Why the price looks generous and the chance of winning shrinks.",
    sections: [
      {
        heading: "One bet, several conditions",
        paragraphs: [
          "A parlay combines two or more selections. In the standard form, every leg must win. If one leg loses, the parlay loses. American books tend to say parlay. British and Australian books tend to say accumulator or acca. The structure is the same. Because the book multiplies the prices, the advertised return grows quickly. So does the chance that one leg fails.",
          "A round robin splits a set of teams into smaller parlays so one miss does not kill every combination. A teaser moves the spread or total and pays less than the unmoved parlay. Both are still bets. Lotbook has no slip on which to build them.",
          notLive,
        ],
      },
      {
        heading: "Correlated legs",
        paragraphs: [
          "Some legs are not independent. A team total and a player total in the same game can describe one performance. Licensed books often restrict those combinations or price them as a single market. This page does not teach readers how to hunt a pricing mistake. It only names the reason a book might refuse the slip.",
        ],
      },
    ],
  },
  {
    slug: "casino-games",
    title: "Casino games, slots, and the house edge",
    h1: "Casino games are house-banked chance, separate from a lottery draw",
    description:
      "Slots, roulette, blackjack, and baccarat are casino games with a house edge. Lotbook is not opening a casino while lottery and betting approvals are still open.",
    kicker: "Casino",
    summary: "What RTP means, and why this approval track is not a casino launch.",
    sections: [
      {
        heading: "A different product from a lottery",
        paragraphs: [
          "A casino game is usually house-banked. The player bets against the operator, and the rules give the house a mathematical edge. Slots, roulette, craps, baccarat, and blackjack sit in this family. Blackjack and some video poker games include decisions, but the edge remains if the house follows a published strategy. A lottery draw is a different license, a different prize pool, and a different regulator in many countries.",
          "Return to player, or RTP, is a long-run statistic: the share of stakes a game is designed to pay back over a huge number of plays. It is not a promise about the next spin. A 96 percent RTP does not mean a session ends 4 percent down. A short session can lose everything or, less often, win.",
          notLive,
        ],
      },
      {
        heading: "Not the product this desk is waiting on",
        paragraphs: [
          "Lotbook’s current scope is a reference for lottery and betting language. It is not a slot site, not a live-dealer room, and not a sweepstakes casino. Even if a lottery or betting approval arrives later, that paper would not by itself authorize casino games. A casino needs its own permission. We will not pretend one sentence covers both.",
        ],
      },
    ],
  },
  {
    slug: "horse-racing",
    title: "Horse racing, fixed odds, and the tote",
    h1: "Horse racing is bet either at a fixed price or into a pool",
    description:
      "Horse racing bets include win, place, and each-way, either at fixed odds or in a tote pool. Lotbook explains the split and tips no horses.",
    kicker: "Horse racing",
    summary: "Win, place, each-way, and the difference between a book and a tote.",
    sections: [
      {
        heading: "Two ways the same race is priced",
        paragraphs: [
          "Fixed-odds racing betting locks a price when the bet is struck, if the book accepts it. A tote, or pari-mutuel pool, does not lock a price in the same way. All stakes on a pool go into a pot, the operator takes a commission, and the rest is divided among the winning tickets. The dividend is known after the race, not before.",
          "A win bet needs the horse to finish first. A place bet needs it to finish in the places the market defined, which depends on the size of the field. An each-way bet is a win bet and a place bet of equal stake, so the total stake is doubled. Those are definitions, not selections.",
          notLive,
        ],
      },
      {
        heading: "No form service",
        paragraphs: [
          "Past runs, going, and jockey statistics are the raw material of a form guide. Lotbook is not a form guide and will not name a horse to back. Publishing a tip would look like a product we are not licensed to sell.",
        ],
      },
    ],
  },
  {
    slug: "esports-betting",
    title: "Esports betting",
    h1: "Esports betting uses ordinary bet types on organized video games",
    description:
      "Esports betting wagers on competitive video-game matches. Lotbook defines the market and does not price matches.",
    kicker: "Esports betting",
    summary: "Same slip shapes, stricter age and integrity questions.",
    sections: [
      {
        heading: "What is actually being bet",
        paragraphs: [
          "Esports betting is sports betting on an organized video-game match or series. Moneylines, maps, handicaps, and totals all appear. The event is a game, but the contract is still a bet: a stake, a price, and a rule for what counts as a win. Friendly matches and unlisted lobbies are a common integrity problem, which is why licensed books stick to scheduled competitions.",
          "Many of the players in the audience are under the age a betting license allows. A legal esports book has to keep minors out. A content site aimed at a game does not become a book by adding odds. Lotbook will not add odds.",
          notLive,
        ],
      },
    ],
  },
  {
    slug: "pools-and-syndicates",
    title: "Betting pools and lottery syndicates",
    h1: "Pools share a pot. Syndicates share a ticket. Neither is run here",
    description:
      "A betting pool splits a prize pot. A lottery syndicate shares one ticket among members. Lotbook defines both and holds no money for either.",
    kicker: "Pools",
    summary: "Office draws and shared tickets, and the paperwork they actually need.",
    sections: [
      {
        heading: "Pools",
        paragraphs: [
          "A pool, or pari-mutuel market, collects stakes and pays winners from that collection after commission. The operator is not taking the other side of each bet at a fixed price. Football pools, racing totes, and some lottery-style games work this way. The prize moves with how many people played and how many of them won.",
          notLive,
        ],
      },
      {
        heading: "Syndicates",
        paragraphs: [
          "A syndicate is a group that agrees to buy a ticket or a set of tickets together and to split any prize by a written share. The legal ticket is the one recorded by the lottery or the book, in a named person’s account or on a physical ticket someone is holding. If that record does not match the group’s story, the group has a dispute, not a jackpot. Lotbook does not form syndicates, hold shares, or keep members’ money.",
          "An office sweepstake on a public event can still be a lottery or a betting pool under local law, even when the buy-in is small. “It is just the office” is not a license.",
        ],
      },
    ],
  },
  {
    slug: "fixed-odds-and-exchanges",
    title: "Fixed odds, betting exchanges, and in-play",
    h1: "Fixed odds, exchanges, and in-play are three different contracts",
    description:
      "Fixed-odds books lock a price, exchanges match customers, and in-play markets move during the event. Lotbook offers none of the three.",
    kicker: "Market types",
    summary: "How the contract changes even when the match is the same.",
    sections: [
      {
        heading: "Fixed odds",
        paragraphs: [
          "A fixed-odds bet locks the price at the moment the book accepts it. Later movement does not rewrite that ticket. The book is the counterparty. If the selection wins under the rules, the book pays that price. This is the ordinary sportsbook contract.",
          notLive,
        ],
      },
      {
        heading: "Exchanges and in-play",
        paragraphs: [
          "A betting exchange matches one customer who wants to back an outcome with another who wants to lay it. The exchange is a marketplace and usually charges a commission on net winnings. Liquidity depends on other people, not on a book deciding to take the bet.",
          "In-play, or live betting, means the market stays open during the event and the price changes as the event changes. It can exist on a fixed-odds book or, less often, on an exchange. It is still a bet. The speed of the price is not a reason this site would display one. Lotbook has no feed and no delay, because it has no market.",
        ],
      },
    ],
  },
  {
    slug: "responsible-play",
    title: "Responsible play and age limits",
    h1: "Lottery and betting are adult products, and this site takes no money",
    description:
      "Lotbook is an adults-only reference. It explains limits and helplines and has no cashier, because it does not accept lottery or betting stakes.",
    kicker: "Responsible play",
    summary: "Age lines, chasing losses, and helplines that are not ours.",
    sections: [
      {
        heading: "Age and place",
        paragraphs: [
          "Where lottery and betting are legal, they are still closed to minors. The age is often 18. In some places it is 21. The license, not this paragraph, sets the number. Lotbook does not ask for a date of birth because it does not open an account. Readers under the local age should leave the topic alone.",
          "Chasing a loss with a larger stake is how a bad day becomes a debt. A licensed operator is expected to offer deposit limits, time limits, and self-exclusion. Those tools matter only where an account exists. There is no Lotbook balance to limit.",
          notLive,
        ],
      },
      {
        heading: "Help that is not operated by us",
        paragraphs: [
          "If gambling is causing harm, use a local helpline rather than a publisher. In the United States, the National Problem Gambling Helpline is 1-800-GAMBLER. In Great Britain, GamCare is 0808 8020 133. Other countries publish their own services. Lotbook does not run those lines and does not receive referral fees from them.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Lotbook have a deposit limit I can set?",
        answer:
          "No. Lotbook does not take deposits. A limit setting would imply an account, and there is no account.",
      },
    ],
  },
  {
    slug: "jurisdictions",
    title: "Licenses and jurisdictions",
    h1: "A license is a permission for a named place, not for the whole internet",
    description:
      "Lottery and betting law is local. Lotbook will name a license before any product goes live, and it does not advise readers on their own country.",
    kicker: "Jurisdictions",
    summary: "Why one legal market does not make the neighboring market legal.",
    sections: [
      {
        heading: "The map is the rule",
        paragraphs: [
          "A lottery that is legal in one state can be illegal to sell in the next. A sportsbook licensed in one country can be banned from advertising in another. Players are usually judged by where they are, not by where the website’s company is registered. A page in English does not travel with a passport.",
          "Lotbook is still finding those approvals. When a product is actually live, the page that offers it will name the license, the regulator, and the territory. If those three lines are missing, the product is not ours and it is not live.",
          notLive,
        ],
      },
      {
        heading: "Not advice",
        paragraphs: [
          "Nothing on this site is a legal opinion about a reader’s city, state, or country. Regulators publish the lists that matter. If a business cannot point to its own entry on that list, a glossary is not a substitute.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which country is Lotbook licensed in?",
        answer:
          "None. Approvals are still open. No lottery or betting product is offered in any territory.",
      },
    ],
  },
  {
    slug: "lottery-betting-glossary",
    title: "Lottery and betting glossary",
    h1: "A glossary of lottery and betting words",
    description:
      "Definitions for lottery, betting, odds, jackpot, parlay, sportsbook, tote, and related words. Lotbook defines them and does not offer the products.",
    kicker: "Glossary",
    summary: "Short definitions for the words the other desks use.",
    sections: [
      {
        heading: "How to read this list",
        paragraphs: [
          "Each entry is a definition, not a market. If a word describes something a person can buy, the seller is a licensed operator somewhere else. Lotbook is not that seller, and the site is not live.",
        ],
      },
    ],
    terms: [
      { term: "Lottery", definition: "A licensed draw that sells chances and pays prizes from ticket sales." },
      { term: "Draw", definition: "The event that produces the winning numbers or symbols." },
      { term: "Ticket", definition: "The record of a chance. Without the operator’s record, a screenshot is not a ticket." },
      { term: "Jackpot", definition: "The top prize of a draw, sometimes rolling to the next draw if nobody wins." },
      { term: "Rollover", definition: "An unwon top prize added to a later draw, where the rules allow it." },
      { term: "Instant game", definition: "A ticket that reveals a result immediately, rather than waiting for a scheduled draw." },
      { term: "Raffle", definition: "A numbered ticket draw, often run by a charity inside strict ticket rules." },
      { term: "Sweepstakes", definition: "A prize promotion. In some countries it must include a free method of entry." },
      { term: "Betting", definition: "Risking a stake at a price on an outcome that is still uncertain." },
      { term: "Wager", definition: "Another word for a bet." },
      { term: "Stake", definition: "The amount risked. It is not the same thing as the possible winnings." },
      { term: "Odds", definition: "The price of a bet, written in decimal, fractional, or American form." },
      { term: "Line", definition: "The market: the price and, where relevant, the spread or total." },
      { term: "Moneyline", definition: "A bet on which side wins, with no point spread." },
      { term: "Point spread", definition: "A handicap added to a side so the bet is on the margin, not only the win." },
      { term: "Total", definition: "A bet on whether a combined score is over or under a posted number." },
      { term: "Futures", definition: "A bet on an outcome decided later, such as a champion." },
      { term: "Proposition bet", definition: "A bet on a detail other than the final result, often a player statistic." },
      { term: "Parlay", definition: "One bet that needs every listed selection to win. Also called an accumulator." },
      { term: "Teaser", definition: "A parlay whose lines are moved in the bettor’s favor in exchange for a shorter price." },
      { term: "Fixed odds", definition: "A price that stays as agreed when the bet is accepted." },
      { term: "In-play", definition: "A market that remains open, and can move, during the event." },
      { term: "Sportsbook", definition: "A licensed business that sets prices and accepts sports bets. Not Lotbook." },
      { term: "Bookmaker", definition: "The party that takes the other side of a fixed-odds bet." },
      { term: "Betting exchange", definition: "A marketplace that matches customers on opposite sides and charges commission." },
      { term: "Pool", definition: "A pot of stakes split among winners after commission, also called pari-mutuel." },
      { term: "Tote", definition: "A racing pool that pays a dividend after the race." },
      { term: "Each-way", definition: "A win bet plus a place bet of equal stake on the same horse or runner." },
      { term: "Syndicate", definition: "A group that agrees to share a ticket and any prize. The operator’s record of ownership controls." },
      { term: "Keno", definition: "A numbers game that pays from a table based on how many marks match a draw." },
      { term: "Bingo", definition: "A card game of chance won by completing a pattern as numbers are called." },
      { term: "House edge", definition: "The mathematical advantage built into a casino game over a long run of play." },
      { term: "RTP", definition: "Return to player: the long-run share of stakes a game is designed to pay back. Not a session promise." },
      { term: "Self-exclusion", definition: "A formal request, at a licensed operator, to be blocked from playing for a period." },
    ],
  },
  {
    slug: "about",
    title: "About Lotbook",
    h1: "Lotbook is the lottery and betting desk, and it is not live",
    description:
      "Lotbook is Toolfolio’s lottery and betting reference. It is not a bookmaker, not a lottery, and not open for play while legal approvals are pending.",
    kicker: "About",
    summary: "Who writes this, what it refuses to be, and when it was last checked.",
    sections: [
      {
        heading: "One niche, one door",
        paragraphs: [
          "Toolfolio keeps each subject on its own subdomain. Kiln is an AI tools directory. Rolepaper is a software jobs board. Lotbook, at lottery.toolfolio.page, is the lottery and betting reference. Jobs do not appear here. AI tools do not appear here. Casino affiliate grids do not appear here.",
          "The desk covers lottery, online lottery, betting, sports betting, odds, jackpots, raffles, sweepstakes, keno, bingo, parlays, horse racing, esports betting, pools, syndicates, fixed odds, and exchanges. Those pages exist so the words are defined in public. They are not a catalog of offers.",
          notLive,
        ],
      },
      {
        heading: "How a page earns its place",
        paragraphs: [
          "A page has to answer a real question in the first screen, name the product honestly, and say that Lotbook does not sell it. Pages are dated. If a definition would require a live price, we leave the price out. Keyword lists without an explanation do not get a URL.",
          "We are not the operator, not the regulator, and not a law firm. Privacy and advertising disclosures for the Toolfolio network stay on the hub.",
        ],
      },
    ],
    faqs: [
      {
        question: "When will Lotbook go live as a lottery or betting service?",
        answer:
          "Only after the legal approvals for that service exist. There is no date on the calendar, and there is no waitlist that reserves a stake.",
      },
    ],
  },
];

export function getPage(slug: string) {
  return pages.find((page) => page.slug === slug);
}
