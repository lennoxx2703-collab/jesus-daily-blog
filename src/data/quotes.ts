export interface FaithQuote {
  id: string;
  person: string;
  quote: string;
  year?: number;
  sourceTitle: string;
  sourceUrl: string;
}

/**
 * Short, attributed public remarks about Jesus / faith.
 * Wording is taken from the linked reports — do not invent or “improve.”
 */
export const quotes: FaithQuote[] = [
  {
    id: 'bieber-live-like-jesus-2015',
    person: 'Justin Bieber',
    quote: 'I just wanna honestly live like Jesus.',
    year: 2015,
    sourceTitle: 'Complex interview (via Billboard)',
    sourceUrl:
      'https://www.billboard.com/music/pop/justin-bieber-selena-gomez-jesus-christ-god-complex-6708203/',
  },
  {
    id: 'bieber-taco-bell-church-2015',
    person: 'Justin Bieber',
    quote:
      "You don't need to go to church to be a Christian. If you go to Taco Bell, that doesn't make you a taco.",
    year: 2015,
    sourceTitle: 'Complex interview (via TIME)',
    sourceUrl:
      'https://time.com/4052800/justin-bieber-complex-magazine-interview-taco-bell-church/',
  },
  {
    id: 'bieber-king-of-my-heart-2025',
    person: 'Justin Bieber',
    quote: 'Jesus [is] the king of my heart.',
    year: 2025,
    sourceTitle: 'Christian Post (livestream as reported)',
    sourceUrl:
      'https://www.christianpost.com/news/justin-bieber-says-jesus-is-the-king-of-my-heart.html',
  },
  {
    id: 'pratt-care-enough-jesus',
    person: 'Chris Pratt',
    quote:
      'I care enough about Jesus to take a stand, even if it cost me. … It’s where my heart is.',
    year: 2025,
    sourceTitle: 'Christian Post interview',
    sourceUrl:
      'https://www.christianpost.com/news/chris-pratt-reveals-moment-he-surrendered-his-platform-to-god.html',
  },
  {
    id: 'pratt-talking-about-jesus',
    person: 'Chris Pratt',
    quote: "What's important to me is talking about Jesus.",
    year: 2025,
    sourceTitle: 'CBN News (Christian Post interview)',
    sourceUrl:
      'https://cbn.com/news/entertainment/chris-pratt-shares-moment-he-turned-jesus-and-chose-never-look-back-its-where-my',
  },
  {
    id: 'curry-altar-christ-2019',
    person: 'Steph Curry',
    quote: 'I felt a calling, went down to the altar, and gave my life to Christ.',
    year: 2019,
    sourceTitle: 'CBN News (Facebook series “Faith”)',
    sourceUrl:
      'https://cbn.com/news/news/steph-curry-explains-moment-he-truly-became-christian-and-gave-my-life-christ',
  },
  {
    id: 'curry-believer-first-2019',
    person: 'Steph Curry',
    quote:
      'I put believer first, because that is supposed to be the roots of everything that I do…',
    year: 2019,
    sourceTitle: 'CBN News (Facebook series “Faith”)',
    sourceUrl:
      'https://cbn.com/news/news/steph-curry-explains-moment-he-truly-became-christian-and-gave-my-life-christ',
  },
  {
    id: 'curry-fca-man-on-cross',
    person: 'Steph Curry',
    quote:
      '…point them towards the Man who died for our sins on the cross.',
    year: 2015,
    sourceTitle: 'Fellowship of Christian Athletes',
    sourceUrl:
      'https://www.fca.org/fca-in-action/blog-detail/2015/06/17/curry-in-his-own-words',
  },
  {
    id: 'kanye-service-to-christ-2019',
    person: 'Kanye West',
    quote:
      "Now that I'm in service to Christ, my job is to spread the gospel… I'm no longer a slave, I'm a son now, a son of God.",
    year: 2019,
    sourceTitle: 'Zane Lowe / Beats 1 interview (Billboard)',
    sourceUrl:
      'https://www.billboard.com/music/rb-hip-hop/kanye-west-zane-lowe-jesus-is-king-interview-8540357/',
  },
  {
    id: 'chance-baptism-changed-life-2019',
    person: 'Chance the Rapper',
    quote:
      'It changed my life for real and now I know exactly where my strength comes from…',
    year: 2019,
    sourceTitle: 'RELEVANT (Queen Radio, as reported)',
    sourceUrl:
      'https://relevantmagazine.com/culture/chance-my-wife-and-getting-baptized-changed-my-life/',
  },
  {
    id: 'chance-ellen-understanding-jesus',
    person: 'Chance the Rapper',
    quote: 'My understanding of a lot of stuff is based on Jesus.',
    year: 2019,
    sourceTitle: 'The Ellen DeGeneres Show (via Christian Post)',
    sourceUrl:
      'https://www.christianpost.com/news/chance-the-rapper-tells-ellen-degeneres-jesus-reason-he-gives-back-to-community.html',
  },
  {
    id: 'shia-barron-ego-let-go-2022',
    person: 'Shia LaBeouf',
    quote: 'God was using my ego to draw me to Him.',
    year: 2022,
    sourceTitle: 'Bishop Barron interview (YouTube)',
    sourceUrl: 'https://www.youtube.com/watch?v=hjxKG4mR3U4',
  },
  {
    id: 'brand-surrendered-christ-2024',
    person: 'Russell Brand',
    quote: "I'm so grateful to be surrendered in Christ.",
    year: 2024,
    sourceTitle: 'The Independent (baptism Instagram, as reported)',
    sourceUrl:
      'https://www.independent.co.uk/arts-entertainment/tv/news/russell-brand-baptism-thames-b2536815.html',
  },
  {
    id: 'wright-jesus-worked-for-me-2022',
    person: 'Letitia Wright',
    quote: 'I had to find what worked for me and I found that Jesus worked for me.',
    year: 2022,
    sourceTitle: 'CBN News (Guardian interview, as reported)',
    sourceUrl:
      'https://cbn.com/news/entertainment/black-panther-star-letitia-wright-reveals-how-christ-transformed-her-life-jesus',
  },
  {
    id: 'ireland-jesus-everything-2023',
    person: 'Kathy Ireland',
    quote: "The most important relationship in my life is Jesus… He's everything!",
    year: 2023,
    sourceTitle: 'Christian Post (Movieguide Awards)',
    sourceUrl:
      'https://www.christianpost.com/news/kathy-ireland-declares-jesus-is-everything-in-her-life.html',
  },
  {
    id: 'washington-unashamed-share-2017',
    person: 'Denzel Washington',
    quote: "I'm unashamed and unafraid to share it!",
    year: 2017,
    sourceTitle: 'Christian Post (movie junket interview)',
    sourceUrl:
      'https://www.christianpost.com/news/denzel-washington-its-difficult-to-trust-that-jesus-died-for-our-sins-we-know-but-we-forget.html',
  },
  {
    id: 'washington-trust-jesus-died-2017',
    person: 'Denzel Washington',
    quote:
      'It is so difficult to trust that Jesus died for our sins because the mind never shuts off… We know, but we forget constantly, moment by moment.',
    year: 2017,
    sourceTitle: 'Christian Post (movie junket interview)',
    sourceUrl:
      'https://www.christianpost.com/news/denzel-washington-its-difficult-to-trust-that-jesus-died-for-our-sins-we-know-but-we-forget.html',
  },
  {
    id: 'cooper-core-of-everything',
    person: 'Alice Cooper',
    quote:
      "He's the core of everything. He's life itself. He's the light… He changes your heart.",
    year: 2024,
    sourceTitle: 'Greg Laurie interview (via Blabbermouth)',
    sourceUrl:
      'https://blabbermouth.net/news/alice-cooper-jesus-christ-is-the-core-of-everything-hes-life-itself-hes-the-light',
  },
  {
    id: 'jelly-roll-heart-for-jesus-2025',
    person: 'Jelly Roll',
    quote: 'Ultimately, I have a heart for God, and I have a heart for Jesus.',
    year: 2025,
    sourceTitle: 'Brandon Lake conversation (via Crosswalk)',
    sourceUrl:
      'https://www.crosswalk.com/headlines/contributors/michael-foust/jelly-roll-opens-up-about-his-faith-declares-i-have-a-heart-for-jesus.html',
  },
  {
    id: 'roumie-surrender-jesus-2023',
    person: 'Jonathan Roumie',
    quote:
      'I literally was on my knees and I said, "Jesus, I surrender myself to you. Take care of everything." And He did.',
    year: 2023,
    sourceTitle: 'Fox News Digital interview',
    sourceUrl:
      'https://www.foxnews.com/lifestyle/jonathan-roumie-faith-prayer-life-advent-always-god-hasnt-forsaken-us',
  },
  {
    id: 'wahlberg-jesus-save-sinners-2022',
    person: 'Mark Wahlberg',
    quote:
      "Jesus didn't come to save the righteous, He came to save the sinners. We're all weak.",
    year: 2022,
    sourceTitle: 'CBN News (Fox News / Raymond Arroyo interview)',
    sourceUrl:
      'https://cbn.com/news/news/jesus-didnt-come-save-righteous-mark-wahlberg-discusses-gods-redemption-new-film-father',
  },
  {
    id: 'tebow-identity-jesus-2016',
    person: 'Tim Tebow',
    quote:
      "I'm so thankful because of my relationship with Jesus Christ and being adopted in the family of God… My identity lies as a child of God, and that's something that will never be shaken.",
    year: 2016,
    sourceTitle: 'Bible Gateway Blog interview',
    sourceUrl:
      'https://www.biblegateway.com/blog/2016/10/discovering-your-identity-in-lifes-storms-an-interview-with-tim-tebow/',
  },
  {
    id: 'grammer-follower-of-jesus-2025',
    person: 'Kelsey Grammer',
    quote: "I'm not going to deny that I have faith and I'm a follower of Jesus.",
    year: 2025,
    sourceTitle: 'Daily Wire interview',
    sourceUrl:
      'https://www.dailywire.com/news/kelsey-grammer-talks-faith-hollywood-and-his-new-christmas-movie',
  },
  {
    id: 'underwood-answer-jesus-2021',
    person: 'Carrie Underwood',
    quote: 'I feel like the answer to all of our problems is Jesus.',
    year: 2021,
    sourceTitle: 'GRAMMY.com interview',
    sourceUrl:
      'https://www.grammy.com/news/carrie-underwood-talks-creating-her-first-gospel-album-my-savior-working-cece-winans-legacy-music',
  },
  {
    id: 'donnie-wahlberg-without-jesus-2026',
    person: 'Donnie Wahlberg',
    quote:
      "I don't know where I would be without Jesus, but I know where I will be with Him!",
    year: 2026,
    sourceTitle: 'CBN News (birthday Instagram post, as reported)',
    sourceUrl:
      'https://cbn.com/news/entertainment/i-was-empty-without-him-singer-and-tv-star-donnie-wahlberg-gets-deep-about',
  },
  {
    id: 'kat-von-d-on-fire-jesus-2024',
    person: 'Kat Von D',
    quote: "I'm on fire for Jesus and I don't plan on this dimming out.",
    year: 2024,
    sourceTitle: 'Relatable with Allie Beth Stuckey (via CBN News)',
    sourceUrl:
      'https://cbn.com/news/entertainment/kat-von-d-reflects-breaking-free-addiction-occult-im-fire-jesus',
  },
  {
    id: 'kirk-franklin-love-jesus-paramount-2025',
    person: 'Kirk Franklin',
    quote:
      'My love for Jesus and my love for his Church – my love for his people – is paramount in everything that I do.',
    year: 2025,
    sourceTitle: 'Premier Christianity interview',
    sourceUrl:
      'https://www.premierchristianity.com/interviews/kirk-franklin-people-have-questioned-my-integrity-but-my-love-for-jesus-is-paramount-in-everything-i-do/19961.article',
  },
  {
    id: 'porter-jr-right-with-jesus-2026',
    person: 'Michael Porter Jr.',
    quote:
      "That's why just make sure you're right with God, man. Not just any God. Make sure you're right with Jesus Christ.",
    year: 2026,
    sourceTitle: 'RELEVANT (Kick livestream with N3on)',
    sourceUrl:
      'https://relevantmagazine.com/culture/thats-why-im-not-scared-of-death-nba-player-michael-porter-jr-spent-a-livestream-telling-n3on-jesus-is-the-only-way/',
  },
  {
    id: 'sanchez-identity-in-christ-2025',
    person: 'Jessica Sanchez',
    quote:
      "My identity is in Christ, and that's what has kept me steady through all of this.",
    year: 2025,
    sourceTitle: 'Christian Post interview (via Crosswalk)',
    sourceUrl:
      'https://www.crosswalk.com/culture/television/agt-finalist-jessica-sanchez-says-faith-in-christ-has-sustained-her.html',
  },
  {
    id: 'forrest-frank-jesus-changed-life-2025',
    person: 'Forrest Frank',
    quote:
      'My main message is that Jesus changed my life, and every song is a reflection of that testimony. He saved my life.',
    year: 2025,
    sourceTitle: 'GRAMMY.com interview',
    sourceUrl:
      'https://www.grammy.com/news/forrest-frank-child-of-god-interview-2025-grammys/',
  },
  {
    id: 'bure-sharing-gospel-2026',
    person: 'Candace Cameron Bure',
    quote:
      "Whether someone's ready for it or not, I'm not going to stop sharing the gospel.",
    year: 2026,
    sourceTitle: 'ChurchLeaders interview',
    sourceUrl:
      'https://churchleaders.com/news/2222755-candace-cameron-bure-tour-sharing-the-gospel-grandmother.html',
  },
  {
    id: 'mclaughlin-christ-saved-me-2024',
    person: 'Sydney McLaughlin-Levrone',
    quote:
      "Christ saved me and it's been the best decision of my life. I haven't looked back.",
    year: 2024,
    sourceTitle: 'Fellowship of Christian Athletes interview',
    sourceUrl:
      'https://www.fca.org/fca-in-action/blog-detail/2024/10/31/olympic-track-and-field-gold-medalist-sydney-mclaughlin-levrone',
  },
  {
    id: 'scheffler-believe-in-jesus-2024',
    person: 'Scottie Scheffler',
    quote:
      "I'm a faithful guy. I believe in a Creator. I believe in Jesus. Ultimately, I think that's what defines me the most.",
    year: 2024,
    sourceTitle: 'Fox News (Masters press conference)',
    sourceUrl:
      'https://www.foxnews.com/sports/masters-favorite-scottie-scheffler-talks-faith-asked-what-defines-him-person',
  },
  {
    id: 'lecrae-jesus-foundation-2025',
    person: 'Lecrae',
    quote:
      'Jesus is my foundation, so let\'s rebuild this thing in a healthier way.',
    year: 2025,
    sourceTitle: 'The Breakfast Club (via RELEVANT)',
    sourceUrl:
      'https://relevantmagazine.com/culture/lecrae-talks-church-hurt-and-reconstructing-his-faith-on-the-breakfast-club/',
  },
  {
    id: 'butker-care-what-jesus-thinks-2024',
    person: 'Harrison Butker',
    quote:
      "I'm a child of God. I need to care about what Jesus thinks of me more than anyone else.",
    year: 2024,
    sourceTitle: 'Fox News (Stronger Men\'s Conference)',
    sourceUrl:
      'https://www.foxnews.com/sports/chiefs-star-kicker-harrison-butker-credits-prayer-sidelines-mental-fortitude',
  },
  {
    id: 'stefani-relationship-with-god-2026',
    person: 'Gwen Stefani',
    quote:
      "The only thing that's important in life is your relationship with God. Everything is from God. It's a miracle!",
    year: 2026,
    sourceTitle: 'Hallow: Prayer & Meditation (via ChurchPop)',
    sourceUrl:
      'https://www.churchpop.com/gwen-stefani-i-want-god-to-use-me-christs-light-talents/',
  },
  {
    id: 'kupp-point-to-jesus-2026',
    person: 'Cooper Kupp',
    quote:
      'I was made to play football, to be on a stage, to be able to point to Jesus, to be able to call people to Him, to be able to live a life that reflects Jesus in every way.',
    year: 2026,
    sourceTitle: 'Arise with the Guys (via Crosswalk)',
    sourceUrl:
      'https://www.crosswalk.com/headlines/contributors/michael-foust/super-bowl-champion-cooper-kupp-says-football-is-a-platform-to-share-jesus.html',
  },
  {
    id: 'hurts-god-greater-high-low-2025',
    person: 'Jalen Hurts',
    quote:
      "God is greater than any high or low. And He's there unconditionally. So [I'm] just leaning on Him, not just in this season but any season of life.",
    year: 2025,
    sourceTitle: 'Super Bowl LIX Opening Night (via Sports Spectrum)',
    sourceUrl:
      'https://sportsspectrum.com/sport/football/2025/02/06/super-bowl-eagles-jalen-hurts-god-is-greater/',
  },
  {
    id: 'barton-drives-me-jesus-2026',
    person: 'Malachi Barton',
    quote:
      "Honestly, what drives me is Jesus Christ, and being a light of God in a business where there isn't a lot of that.",
    year: 2026,
    sourceTitle: 'Variety profile (Camp Rock 3, Aug 2026)',
    sourceUrl:
      'https://variety.com/2026/tv/features/malachi-barton-camp-rock-3-disney-faith-god-1236826142/',
  },
  {
    id: 'kb-jesus-reigns-2026',
    person: 'KB',
    quote:
      'There is a King with a Kingdom that is here and coming. Jesus reigns and His Kingdom will not be shaken.',
    year: 2026,
    sourceTitle: 'CCM Magazine cover story (Oct 2026)',
    sourceUrl: 'https://www.ccmmagazine.com/news/kb-cover-story-october-2026/',
  },
  {
    id: 'mcdonough-one-boss-god-2026',
    person: 'Neal McDonough',
    quote:
      "I have one boss, and that's God. So, what can I do to make my Boss happy? What can I do to spread His word through entertainment?",
    year: 2026,
    sourceTitle: 'Crosswalk Headlines interview (Oct 2026)',
    sourceUrl:
      'https://www.crosswalk.com/headlines/contributors/michael-foust/neal-mcdonough-says-god-guides-his-hollywood-career-i-have-one-boss.html',
  },
  {
    id: 'murray-jesus-with-me-every-day-2022',
    person: 'Chad Michael Murray',
    quote:
      'I feel stronger and safer walking onto my sets every day knowing that I have God with me every day. Jesus is there with me every day.',
    year: 2022,
    sourceTitle: 'Fox News Digital interview (May 2022)',
    sourceUrl: 'https://www.foxnews.com/entertainment/chad-michael-murray-hollywood-faith-religion',
  },
  {
    id: 'asbury-loved-jesus-entire-time-2026',
    person: 'Cory Asbury',
    quote: "I've loved Jesus the entire time.",
    year: 2026,
    sourceTitle: 'RELEVANT Magazine profile (Oct 2026)',
    sourceUrl: 'https://relevantmagazine.com/magazine/cory-asbury-ran-from-his-calling-for-five-years-this-album-is-him-coming-home/',
  },
  {
    id: 'corgan-jesus-lord-and-savior-2026',
    person: 'Billy Corgan',
    quote:
      "I made the decision that I was going to talk about God honestly, at least God in my life or believing in Jesus as my Lord and Savior. And if it was going to hurt me, I didn't care.",
    year: 2026,
    sourceTitle: 'The Magnificent Others podcast with Michael Sweet, via The Christian Post (Sept 2026)',
    sourceUrl: 'https://www.christianpost.com/news/billy-corgan-talks-faith-calls-jesus-my-lord-and-savior.html',
  },  {
    id: 'wilson-authentic-relationship-jesus-2026',
    person: 'Lainey Wilson',
    quote:
      "I feel like the Jesus that I knew now is not the one that I grew up knowing. … I feel like I am finally starting to have an authentic relationship with Jesus Christ.",
    year: 2026,
    sourceTitle: 'Dove Awards acceptance remarks, via Crosswalk Headlines (Oct 2026)',
    sourceUrl: 'https://www.crosswalk.com/headlines/contributors/michael-foust/lainey-wilson-opens-up-about-her-authentic-relationship-with-jesus-christ-at-dove-awards.html',
  },
  {
    id: 'posner-heart-much-bigger-2026',
    person: 'Mike Posner',
    quote:
      "Christ has not made my life or my heart smaller, but much, much bigger. I'm working on developing more and more of a personal relationship with God.",
    year: 2026,
    sourceTitle: 'Instagram baptism post, via The Christian Post (Aug 2026)',
    sourceUrl: 'https://www.christianpost.com/news/mike-posner-embraces-christianity-gets-baptized.html',
  },
  {
    id: 'kramer-died-for-our-sins-2026',
    person: 'Jana Kramer',
    quote:
      "We all have our hard moments. And we have someone that died for our sins, and that is there for us always. He's wanting us to seek Him.",
    year: 2026,
    sourceTitle: 'Interview with The Christian Post (Oct 2026)',
    sourceUrl: 'https://www.christianpost.com/news/jana-kramer-stars-in-faith-filled-christmas-film-the-one.html',
  },
  {
    id: 'henderson-apart-from-jesus-2026',
    person: 'TreVeyon Henderson',
    quote:
      "I once thought I was a 'tough soldier' until I met Jesus, then I realized that I'm so weak without Him, and apart from Jesus I can't do anything.",
    year: 2026,
    sourceTitle: 'X post, via The Christian Post (Aug 2026)',
    sourceUrl: 'https://www.christianpost.com/news/nfls-treveyon-henderson-apart-from-jesus-i-cant-do-anything.html',
  },
  {
    id: 'john-cooper-christ-will-meet-you-2026',
    person: 'John Cooper (Skillet)',
    quote:
      'Whatever your situation is, Christ will meet you. I can promise you that. … It might take a while, but do not give up because He will meet you.',
    year: 2026,
    sourceTitle: 'Interview with The Christian Post (Oct 2026)',
    sourceUrl: 'https://www.christianpost.com/news/john-cooper-says-skillets-vulnerable-new-ep-offers-hope.html',
  },  {
    id: 'polaha-god-met-me-2026',
    person: 'Kristoffer Polaha',
    quote:
      "I know in my own life, I'm not perfect and have sinned. And if I didn't know a loving God who loved me in spite of that, then I would never have been the prodigal son who'd have to come back home. … And God, man, he met me and I can't deny it.",
    year: 2026,
    sourceTitle: 'Interview with EntertainmentNow (Oct 2026)',
    sourceUrl: 'https://entertainmentnow.com/hallmark/kristoffer-polaha-marriage-faith-space-between-us/',
  },
  {
    id: 'matthew-west-surrender-freedom-2026',
    person: 'Matthew West',
    quote:
      "As a follower of Christ, what I've discovered is when I surrender my life to a higher authority, I find freedom, not imprisonment. I find true strength and true power, not weakness.",
    year: 2026,
    sourceTitle: 'Interview with The Christian Post (Sep 2026)',
    sourceUrl: 'https://www.christianpost.com/news/matthew-west-jesus-is-king-is-a-call-to-surrender-control.html',
  },  {
    id: 'maye-follow-jesus-christ-2026',
    person: 'Drake Maye',
    quote:
      "Being able to shine a light on others and get them to follow Jesus Christ is what I'm here for and what God put me here to do.",
    year: 2026,
    sourceTitle: 'Interview with Sports Spectrum (Super Bowl LX media, Feb 2026)',
    sourceUrl: 'https://sportsspectrum.com/sport/football/2026/10/12/patriots-drake-maye-5-touchdowns-thanks-good-lord/',
  },
  {
    id: 'grylls-found-in-christ-2026',
    person: 'Bear Grylls',
    quote:
      'The thing that truly sets us free is finding home. That we are found in Christ. Found exactly as we are, mess and all.',
    year: 2026,
    sourceTitle: 'Instagram post (Oct 18, 2026), reported by Crosswalk',
    sourceUrl: 'https://www.crosswalk.com/headlines/contributors/michael-foust/bear-grylls-says-jesus-changed-how-he-sees-himself-and-others-all-needing-his-mercy.html',
  },
  {
    id: 'zach-bryan-god-in-everything-2026',
    person: 'Zach Bryan',
    quote:
      "I've always weirdly had God at the centre of everything from the time I was 15 onwards. I've seen God in everything.",
    year: 2026,
    sourceTitle: 'Conversation with Matthew McConaughey (Oct 2026), reported by Holler',
    sourceUrl: 'https://holler.country/news/breaking/zach-bryan-opens-up-about-faith-and-says-his-wife-samantha-introduced-him-to-catholicism-ive-seen-god-in-everything/',
  },
  {
    id: 'cooper-relationship-back-jesus-2026',
    person: 'Alice Cooper',
    quote:
      'When I got sober, finally, 43 years ago, what occurred to me was the fact that I needed my relationship back with Jesus Christ.',
    year: 2026,
    sourceTitle: 'Rolling Stone interview on his memoir Devil on My Shoulder (Oct 2026)',
    sourceUrl: 'https://www.rollingstone.com/music/music-features/alice-cooper-devil-on-my-shoulder-book-interview-1235640323/',
  },  {
    id: 'pratt-faith-start-end-day-2026',
    person: 'Chris Pratt',
    quote:
      "I'm always gonna be a man of faith. My faith is how I start my day, it's how I end my day. It's the most important thing that I'll be able to pass on to my kids.",
    year: 2026,
    sourceTitle: 'Fox News Digital interview ahead of The Terminal List Season 2 (Oct 2026), reported by Crosswalk',
    sourceUrl: 'https://www.crosswalk.com/headlines/contributors/michael-foust/chris-pratt-says-faith-in-christ-shapes-his-life-its-how-i-start-my-day-its-how-i-end-my-day.html',
  },
  {
    id: 'kirk-franklin-sincere-love-jesus-2026',
    person: 'Kirk Franklin',
    quote:
      "I've spent my entire life striving, striving to show people my sincere love for Jesus Christ.",
    year: 2026,
    sourceTitle: 'Audacy interview with Big Mack on I Am What I Am (Oct 2026)',
    sourceUrl: 'https://www.audacy.com/national/music/kirk-franklin-i-am-what-i-am',
  },
  {
    id: 'bocelli-life-in-good-hands-2021',
    person: 'Andrea Bocelli',
    quote:
      'Whoever puts his life in the hands of the one who created it, who wants him, desires and loves him, puts their life in good hands.',
    year: 2021,
    sourceTitle: 'EWTN News In-Depth interview with Colm Flynn (2021)',
    sourceUrl: 'https://www.youtube.com/watch?v=oN_FVhfZEPw',
  },
  {
    id: 'mckellar-jesus-this-whole-time-2026',
    person: 'Danica McKellar',
    quote: "It's been Jesus this whole time, and I just didn't recognize it.",
    year: 2026,
    sourceTitle: 'Beliefnet, quoting her Christian Post interview (Oct 2026)',
    sourceUrl:
      'https://www.beliefnet.com/columnists/idolchatter/2026/10/danica-mckellar-reveals-how-candace-cameron-bure-led-her-to-jesus-its-been-him-this-whole-time.html',
  },
  {
    id: 'montell-jordan-do-it-afraid-2026',
    person: 'Montell Jordan',
    quote:
      "We have to go into these situations knowing that God knows it's gonna be scary. He was afraid. There were things Jesus was afraid of.",
    year: 2026,
    sourceTitle: 'RELEVANT Magazine interview, "This Is How Montell Jordan Does It Now" (Oct 15, 2026)',
    sourceUrl:
      'https://relevantmagazine.com/magazine/this-is-how-they-do-it-now-montell-and-kristin-jordan-on-faith-marriage-and-doing-it-afraid/',
  },
  {
    id: 'elijah-alexander-experience-jesus-2026',
    person: 'Elijah Alexander',
    quote: 'This just happened to be the way I needed to experience Jesus.',
    year: 2026,
    sourceTitle: 'Movieguide, quoting the "Unashamed" podcast, "Joking With Jonathan Roumie Changed This CHOSEN Actor\'s Life" (Oct 25, 2026)',
    sourceUrl:
      'https://www.movieguide.org/news-articles/joking-with-jonathan-roumie-changed-this-chosen-actors-life.html',
  },
  {
    id: 'garfield-encounter-remains-2026',
    person: 'Andrew Garfield',
    quote: 'When you have that kind of blessed encounter with the image of Christ in the way that I did have... Yes, it remains.',
    year: 2026,
    sourceTitle: 'National Catholic Register, "Spidey\'s Sense: Andrew Garfield Discusses Faith, Grief and \'Falling in Love With Jesus\'" (Sep 2, 2026)',
    sourceUrl:
      'https://www.ncregister.com/interview/andrew-garfield-on-faith-the-uprising',
  },
  {
    id: 'chynna-phillips-say-yes-2026',
    person: 'Chynna Phillips',
    quote: '…The teachings of Christ say that there is absolutely nothing you can bring to the table, that Jesus did all the work on the cross and that all you have to do is say yes.',
    year: 2026,
    sourceTitle: 'The Christian Post, "Chynna Phillips urges husband Billy Baldwin to embrace Jesus" (Oct 28, 2026), quoting the "Holding On" podcast',
    sourceUrl:
      'https://www.christianpost.com/news/chynna-phillips-urges-husband-billy-baldwin-to-embrace-jesus.html',
  },
  {
    id: 'granger-smith-greatest-news-2026',
    person: 'Granger Smith',
    quote: 'God came to the world in the personhood, the body of Jesus Christ, who lived the perfect life that we could not, went to the cross in a way we deserved and He did not… And that is the greatest news the world has ever known.',
    year: 2026,
    sourceTitle: 'CBN News, "Conversations From Studio 5": Conversation with Granger Smith (Oct 2, 2026)',
    sourceUrl:
      'https://podcasts.apple.com/us/podcast/conversations-from-studio-5/id1643193730',
  },
  {
    id: 'sophie-cunningham-nothing-separate-2026',
    person: 'Sophie Cunningham',
    quote: 'There’s nothing that you can or can’t do that’s going to separate you from God’s love and grace and forgiveness. That’s why Jesus came and died on the cross, because he already knew everything you were going to do.',
    year: 2026,
    sourceTitle: 'Premier Christian News: WNBA’s Sophie Cunningham speaks about faith with Theo Von (Nov 1, 2026)',
    sourceUrl:
      'https://premierchristian.news/en/news/article/a-revival-happening-wnba-s-sophie-cunningham-speaks-about-faith-in-elite-sport-with-theo-von',
  },
  {
    id: 'iskander-christ-makes-my-heart-2026',
    person: 'Michael Iskander',
    quote: 'I pray that Christ makes my heart resemble a little bit of what David’s was.',
    year: 2026,
    sourceTitle: 'Movieguide: What House of David Taught Michael Iskander About Prayer and Pride (Nov 2, 2026; Liberty University Convocation, Mar 11, 2026)',
    sourceUrl:
      'https://www.movieguide.org/news-articles/house-of-david-taught-michael-iskander-about-prayer-pride.html',
  },
  {
    id: 'roumie-face-fades-2026',
    person: 'Jonathan Roumie',
    quote: 'My face may fade from people’s minds over the years, and that’s great. But hopefully as my face fades, their hearts grow more deeply in love with Jesus.',
    year: 2026,
    sourceTitle: 'CCM Magazine: Jonathan Roumie November 2026 Cover Story (Nov 2, 2026)',
    sourceUrl:
      'https://www.ccmmagazine.com/news/jonathan-roumie-and-the-songs-inspired-the-chosen-cover-story-november-2026/',
  },
  {
    id: 'alex-call-they-see-jesus-2026',
    person: 'Alex Call',
    quote: 'If Jesus is calling me and all of us to do that, well, then I want to play my part. I want to do my thing for Christ. I want to live it out in a way that, you know, other people see my faith, and they say they see Jesus.',
    year: 2026,
    sourceTitle: 'Movieguide: This Dodgers Outfielder Is Learning to ‘Embrace’ Trials (Nov 4, 2026; “The Walk” podcast, May 2026)',
    sourceUrl:
      'https://www.movieguide.org/news-articles/dodgers-outfielder-alex-call-is-learning-to-embrace-trials.html',
  },
  {
    id: 'caviezel-saved-me-love-him-2026',
    person: 'Jim Caviezel',
    quote: 'He saved me, and I love Him, and I want the world to know.',
    year: 2026,
    sourceTitle: 'Movieguide: How a Conversation With Jimmy Stewart Inspired Jim Caviezel’s Career (Nov 5, 2026; The Michael Knowles Show, Nov 1, 2026)',
    sourceUrl:
      'https://www.movieguide.org/news-articles/a-conversation-with-jimmy-stewart-inspired-jim-caviezels-career.html',
  },
  {
    id: 'jen-lilley-jesus-center-marriage-2026',
    person: 'Jen Lilley',
    quote:
      'And I think that for us, keeping Jesus at the center of our marriage has really been what has gotten us through extremely difficult times.',
    year: 2026,
    sourceTitle: 'Fox News Digital interview (Nov 6, 2026)',
    sourceUrl:
      'https://www.foxnews.com/entertainment/jimmy-star-jen-lilley-says-keeping-jesus-center-marriage-helped-through-extremely-difficult-times',
  },
  {
    id: 'cousins-fan-vs-follower-2026',
    person: 'Kirk Cousins',
    quote:
      'There’s a difference between being a fan of Jesus and being a follower of Jesus.',
    year: 2026,
    sourceTitle: 'Movieguide (Nov 6, 2026), quoting a Christhlete video',
    sourceUrl:
      'https://www.movieguide.org/news-articles/nfl-qb-kirk-cousins-follows-jesus-no-matter-what-it-costs.html',
  },
  {
    id: 'jennifer-oneill-love-of-my-life-2026',
    person: "Jennifer O'Neill",
    quote:
      'So, at 38 years old… the love of my life came in, Jesus, and just changed everything.',
    year: 2026,
    sourceTitle: 'Parent Compass Radio, “CoverGirl Fame to Faith” (Nov 6, 2026)',
    sourceUrl: 'https://www.oneplace.com/ministries/parent-compass-radio/',
  },
  {
    id: 'khloe-kardashian-jesus-son-of-god-2026',
    person: 'Khloé Kardashian',
    quote:
      "I'm a child of God, and I believe in God and that Jesus is the son of God, and that's my belief system. It's something that gets me through every day, good or bad.",
    year: 2026,
    sourceTitle: 'Movieguide, “5 Celebrities Who Have Talked About God or Faith in 2026” (Jan 15, 2026), quoting her podcast',
    sourceUrl: 'https://www.movieguide.org/news-articles/5-celebrities-who-have-talked-about-god-or-faith-in-2026.html',
  },
  {
    id: 'xavier-smalls-light-dark-industry-2026',
    person: 'Xavier Smalls',
    quote:
      "I want to be the light in this dark industry and be an example of what it means to be a follower of Jesus while also being in the entertainment industry. It's difficult because you're called to say and do a lot of controversial things. But for me, it's always God.",
    year: 2026,
    sourceTitle: 'The Quintessential Gentleman, “Xavier Smalls on ‘Beauty in Black,’ Fatherhood and Finding Purpose Beyond Acting” (Nov 10, 2026)',
    sourceUrl: 'https://www.theqgentleman.com/post/2026-11-xavier-smalls-on-beauty-in-black-fatherhood-and-finding-purpose-beyond-acting/',
  },
  {
    id: 'chase-rice-choose-jesus-2026',
    person: 'Chase Rice',
    quote:
      "I just know that I want to choose Jesus. I want to choose Jesus today. I want to choose Jesus in this moment, in this struggle, in this good thing. If I'm doing that, I can't go wrong there.",
    year: 2026,
    sourceTitle: 'Whiskey Riff, “I Want To Choose Jesus” – Chase Rice on the Take Back Ocala podcast (Nov 3, 2026)',
    sourceUrl: 'https://www.whiskeyriff.com/2026/11/03/i-want-to-choose-jesus-chase-rice-opens-up-about-finding-his-faith-in-vulnerable-conversation-about-trauma-loss-shame/',
  },
  {
    id: 'caviezel-only-want-them-to-see-you-2026',
    person: 'Jim Caviezel',
    quote: "And I had asked Him, 'I don't want them to see me, I only want them to see you.'",
    year: 2026,
    sourceTitle: 'The Christian Post: Jim Caviezel claims Jesus physically appeared, convinced him to star in “The Passion of the Christ” (Nov 12, 2026; Hang Out with Sean Hannity, Nov 10, 2026)',
    sourceUrl: 'https://www.christianpost.com/news/jim-caviezel-claims-jesus-physically-appeared-to-him.html',
  },
  {
    id: 'cam-bynum-jesus-famous-before-me-2026',
    person: 'Cam Bynum',
    quote: '…to always make Jesus famous before me.',
    year: 2026,
    sourceTitle: 'Sports Spectrum Podcast: Indianapolis Colts safety Cam Bynum on faith, joy, in-game celebrations (Nov 13, 2026)',
    sourceUrl: 'https://sportsspectrum.com/podcast/2026/11/13/podcast-colts-safety-cam-bynum-faith-joy-celebrations/',
  },
  {
    id: 'drake-thomas-jesus-everything-2026',
    person: 'Drake Thomas',
    quote: 'Jesus is everything to me. Without Jesus, I\'m not here. He\'s the unshakeable foundation that I lean on in all situations.',
    year: 2026,
    sourceTitle: "Sports Spectrum: Seahawks LB Drake Thomas goes from undrafted to Super Bowl starter: 'Jesus is everything to me' (Feb 5, 2026)",
    sourceUrl: 'https://sportsspectrum.com/sport/football/2026/02/05/seahawks-drake-thomas-super-bowl-jesus-everything/',
  },  {
    id: 'sal-stewart-jesus-everlasting-2026',
    person: 'Sal Stewart',
    quote: 'Baseball can come and go in a heartbeat, but Jesus is everlasting. … When my identity is in Christ, I always know who I am.',
    year: 2026,
    sourceTitle: "Sports Spectrum: Reds 1B Sal Stewart wins Rookie of the Year, knows 'Jesus is King' (Nov 10, 2026; quoting CBN Sports)",
    sourceUrl: 'https://sportsspectrum.com/sport/baseball/2026/11/10/cincinnati-reds-sal-stewart-rookie-year-jesus-king/',
  },
  {
    id: 'grammer-stand-up-for-jesus-2026',
    person: 'Kelsey Grammer',
    quote: "We have a lot of things to do, and some of them are just to stand up for Jesus. … But if somebody asks me to deny that I believe in Christ, I'm not going to do it.",
    year: 2026,
    sourceTitle: "The Christian Post: Kelsey Grammer reflects on patriotism, vows to never deny Jesus Christ (Nov 12, 2026)",
    sourceUrl: 'https://www.christianpost.com/news/kelsey-grammer-vows-to-never-deny-jesus-christ.html',
  },
  {
    id: 'kj-apa-on-my-knees-2026',
    person: 'KJ Apa',
    quote: "Faith is everything. … I've certainly been there in my life where I've been on my knees, like, begging for God to help me with something, something that I can't do myself.",
    year: 2026,
    sourceTitle: "The Christian Post: KJ Apa, 'Jimmy' cast reveal how Jimmy Stewart's faith sustained him (Nov 7, 2026)",
    sourceUrl: 'https://www.christianpost.com/news/kj-apa-jimmy-cast-on-how-jimmy-stewarts-faith-sustained-him.html',
  },
  {
    id: 'mary-beth-mclaughlin-here-for-jesus-2026',
    person: 'Mary Beth McLaughlin',
    quote: "I don't want to live like this any more. I'm here for Jesus. I'm here to be a witness to my teammates.",
    year: 2026,
    sourceTitle: "Sports Spectrum: Mary Beth McLaughlin helps Vanderbilt women's soccer earn No. 1 seed, knows 'I'm here for Jesus' (Nov 17, 2026)",
    sourceUrl: 'https://sportsspectrum.com/sport/soccer/2026/11/17/mary-beth-mclaughlin-vanderbilt-soccer-here-for-jesus/',
  },
  {
    id: 'lou-gramm-lord-and-savior-2026',
    person: 'Lou Gramm',
    quote: "He definitely is my lord and savior. He's saved me from a number of things — drug addiction and alcoholism. I've been clean and sober for over 30 years.",
    year: 2026,
    sourceTitle: "Blabbermouth: Lou Gramm on the I Love You, Jesus podcast (Nov 19, 2026)",
    sourceUrl: 'https://blabbermouth.net/news/lou-gramm-says-jesus-saved-him-from-death-from-his-brain-tumor-i-know-that-jesus-was-guiding-that-doctors-hands-during-the-operation',
  },
  {
    id: 'cam-little-jesus-bringing-me-up-2026',
    person: 'Cam Little',
    quote: "Even when I was down in the low, Jesus was bringing me back up. Even when I'm up here, Jesus is still bringing me back up to even higher heights.",
    year: 2026,
    sourceTitle: "Sports Spectrum: Jaguars kicker Cam Little knows 'Jesus has changed my life' (Nov 19, 2026, quoting Identity Sports podcast)",
    sourceUrl: 'https://sportsspectrum.com/sport/football/2026/11/19/jaguars-kicker-cam-little-leagues-best-jesus-changed-life/',
  },
  {
    id: 'will-anderson-owe-all-to-jesus-2026',
    person: 'Will Anderson Jr.',
    quote: 'Thank You, Jesus. Jesus, I owe all I am to You. … Without You, I am nothing.',
    year: 2026,
    sourceTitle: "Sports Spectrum: Texans DE Will Anderson leading Houston's resurgence, gives 'all the glory to God' (Nov 9, 2026, quoting his contract-extension press conference)",
    sourceUrl: 'https://sportsspectrum.com/sport/football/2026/11/09/texans-will-anderson-houston-resurgence-glory-god/',
  },
  {
    id: 'tomlin-hope-is-in-jesus-2026',
    person: 'Chris Tomlin',
    quote: "That's the message we get to share every Christmas, is [to] remind people of the hope, remind the world of the hope that we have, and that is in Jesus.",
    year: 2026,
    sourceTitle: "The Christian Post: Chris Tomlin says 'there is no Christmas without the cross' in new holiday worship album (Nov 17, 2026 interview)",
    sourceUrl: 'https://www.christianpost.com/news/chris-tomlin-says-there-is-no-christmas-without-the-cross.html',
  },
  {
    id: 'purdy-free-through-jesus-2025',
    person: 'Brock Purdy',
    quote: "I've given my life to Jesus. … And now I have this freedom to go and live changed and free through Jesus.",
    year: 2025,
    sourceTitle: "Sports Spectrum Podcast (Mar 2025), quoted in Sports Spectrum: 49ers QB Brock Purdy making MVP case, has 'trusted in God' amid career success (Nov 23, 2026)",
    sourceUrl: 'https://sportsspectrum.com/sport/football/2026/11/23/49ers-brock-purdy-mvp-case-trusted-in-god-success/',
  },
  {
    id: 'charles-esten-individual-turnstile-2026',
    person: 'Charles Esten',
    quote: "That's not how a relationship… and faith works. It's more the individual turnstile — you've got to find your way to that connection.",
    year: 2026,
    sourceTitle: "CBN News: Hollywood Star Charles Esten Gets REAL About Jesus and Faith (Nov 22, 2026)",
    sourceUrl: 'https://cbn.com/news/entertainment/hollywood-star-charles-esten-gets-real-about-jesus-and-faith',
  },
  {
    id: 'mcclurkin-nothing-without-jesus-2026',
    person: 'Donnie McClurkin',
    quote: "We make celebrities, but the truth of the matter is we're nothing without Jesus. … I want to make sure that I lay everything at His feet and that He gets all of the glory.",
    year: 2026,
    sourceTitle: "CBN News: 'It's Time to Hang the Hat Up': Gospel Artist Donnie McClurkin Drops Final Album (Nov 20, 2026)",
    sourceUrl: 'https://cbn.com/news/entertainment/its-time-hang-hat-gospel-artist-donnie-mcclurkin-drops-final-album',
  },
  {
    id: 'stroud-audience-of-one-2026',
    person: 'C.J. Stroud (Texans QB)',
    quote: "It makes sense when everybody has faith when everything is going right. That's not really faith. Faith is what you can't see. … I know for myself and I know for a lot of our players, we're doing it for an audience of one, that's God.",
    year: 2026,
    sourceTitle: "RELEVANT: Texans Quarterback C.J. Stroud: 'We're doing it for an audience of one, that's God' (Nov 21, 2026, postgame press conference)",
    sourceUrl: 'https://relevantmagazine.com/culture/sports/texans-quarterback-c-j-stroud-were-doing-it-for-an-audience-of-one-thats-god/',
  },
  {
    id: 'aiden-flora-one-of-his-disciples-2026',
    person: 'Aiden Flora (Iowa State RB, nation\'s leading rusher)',
    quote: "I get to play at this high level and just speak His name and be one of His disciples. I believe that He's put me on this platform to spread His Word. I think that's my 'why.'",
    year: 2026,
    sourceTitle: "Sports Spectrum: Iowa State's Aiden Flora, nation's leading rusher, chases Heisman Trophy 'with God as my guide' (Nov 24, 2026, quoting the Heisman Hopefuls Podcast)",
    sourceUrl: 'https://sportsspectrum.com/sport/football/2026/11/24/iowa-state-aiden-flora-leading-rusher-heisman-god-guide/',
  },
  {
    id: 'hillary-scott-he-chooses-us-2026',
    person: 'Hillary Scott (Lady A)',
    quote: "But He doesn't wait until we're all painted up and pretty and performing perfectly. He chooses us. … We can be a dirty mess. And He just welcomes us in.",
    year: 2026,
    sourceTitle: "Crosswalk Headlines: Lady A's Hillary Scott Opens Up About Her Faith in Jesus and Her Love for 'The Chosen' (Michael Foust, Nov 17, 2026)",
    sourceUrl: 'https://www.crosswalk.com/headlines/contributors/michael-foust/lady-as-hillary-scott-opens-up-about-her-faith-in-jesus-and-her-love-for-the-chosen.html',
  },
  {
    id: 'devon-dampier-all-my-faith-christ-2026',
    person: 'Devon Dampier (Utah QB)',
    quote: "I'm a Christian. I put all my faith into Christ … Football isn't my No. 1 priority. My relationship with God means everything to me.",
    year: 2026,
    sourceTitle: "Sports Spectrum: Dual-threat QB Devon Dampier leading No. 2 Utah as he strives 'to be more Christlike' (Cole Claybourn, Nov 12, 2026, quoting Deseret News)",
    sourceUrl: 'https://sportsspectrum.com/sport/football/2026/11/12/devon-dampier-utah-aims-more-christlike/',
  },
  {
    id: 'fatima-bosch-owe-to-god-2026',
    person: 'Fátima Bosch (Miss Universe 2025)',
    quote: "Everything I am and everything I was able to achieve on this stage I owe first and foremost to God. My faith has been my support at every step and today I close this chapter with a heart full of gratitude, proudly proclaiming what I believe in.",
    year: 2026,
    sourceTitle: "The Christian Post: Fátima Bosch says goodbye to Miss Universe: 'Long live Christ the King' (Javier Bolaños, Nov 25, 2026)",
    sourceUrl: 'https://www.christianpost.com/news/ftima-bosch-says-goodbye-to-miss-universe-long-live-christ.html',
  },
  {
    id: 'undertaker-bring-us-home-2026',
    person: "Mark Calaway ('The Undertaker', WWE Hall of Famer)",
    quote: "Jesus came down, I believe wholeheartedly that he got on that cross for a reason, and that was to bring us home to the Father.",
    year: 2026,
    sourceTitle: "ChurchLeaders: 'The Undertaker' Mark Calaway: Jesus Came To 'Bring Us Home to the Father' (Stephanie Martin, Dec 1, 2026, quoting The School of Hard Knocks interview)",
    sourceUrl: 'https://churchleaders.com/news/2226213-the-undertaker-mark-calaway-jesus-home-father.html',
  },
  {
    id: 'micah-potter-relationship-with-jesus-2026',
    person: 'Micah Potter (Portland Trail Blazers center)',
    quote: "It comes from my relationship with Jesus … the thankfulness I have for what He's provided for me and my family.",
    year: 2026,
    sourceTitle: "The Christian Post: NBA player credits 'relationship with Jesus' for his 'positive attitude' (Ryan Foley, Dec 2, 2026, postgame interview Dec 1, 2026)",
    sourceUrl: 'https://www.christianpost.com/news/nba-player-credits-walk-with-jesus-im-going-to-get-spiritual.html',
  },
  {
    id: 'jamie-macdonald-first-love-2026',
    person: 'Jamie MacDonald (Christian singer, 2026 GMA Dove New Artist of the Year)',
    quote: "This music all came from a really long, quiet, hidden season with the Lord … But He's my first love, and so I don't think I'm gonna have a hard time squirreling away with the Lord and making sure that He's number one.",
    year: 2026,
    sourceTitle: "Crosswalk: Jamie MacDonald Says Jesus Remains Her 'First Love' Amid Fast Rise in Christian Music (Michael Foust, Dec 3, 2026)",
    sourceUrl: 'https://www.crosswalk.com/headlines/contributors/michael-foust/jamie-macdonald-says-jesus-remains-her-first-love-amid-fast-rise-in-christian-music.html',
  },
  {
    id: 'brandon-lowe-jesus-fill-that-bag-2026',
    person: 'Brandon Lowe (MLB second baseman, 2026 Silver Slugger)',
    quote: "This world and the ideas of this world always leave room for more … It's just thrown into an empty bag with a hole at the bottom; it doesn't fill up anything. But if you put Jesus first in everything else, Jesus can help you fill that bag.",
    year: 2026,
    sourceTitle: "Sports Spectrum: Slugger Brandon Lowe not worried amid MLB lockout, free agency as he keeps 'Jesus first' (Cole Claybourn, Dec 3, 2026)",
    sourceUrl: 'https://sportsspectrum.com/sport/baseball/2026/12/03/brandon-lowe-mlb-lockout-free-agency-jesus-first/',
  },
  {
    id: 'stephen-baldwin-sure-of-jesus-2026',
    person: 'Stephen Baldwin (actor)',
    quote: "When the world seems like it's falling apart, we need something we can really be sure of. And that thing for me is Jesus.",
    year: 2026,
    sourceTitle: "Fox News Digital: Stephen Baldwin says Hollywood is seeing 'mind-blowing' shift as more celebrities embrace Christianity (Danielle Minnetian, Nov 28, 2026)",
    sourceUrl: 'https://www.foxnews.com/entertainment/stephen-baldwin-hollywood-mind-blowing-shift-celebrities-embrace-christianity',
  },
  {
    id: 'mccaffrey-faith-in-jesus-bart-starr-2026',
    person: 'Christian McCaffrey (49ers RB)',
    quote: "The things that were consistent for me — that I truly believe I wouldn't be standing up here without it — was God, my faith in Jesus, and the people around me.",
    year: 2026,
    sourceTitle: "Sports Spectrum: 49ers RB Christian McCaffrey honored at Super Bowl Breakfast, credits 'my faith in Jesus' (Kevin Mercer, Feb 10, 2026)",
    sourceUrl: 'https://sportsspectrum.com/sport/football/2026/02/10/christian-mccaffrey-super-bowl-breakfast-faith-jesus/',
  },
  {
    id: 'pratt-big-gift-jesus-here-now-2026',
    person: 'Chris Pratt',
    quote: "We all know He was born in a manger 2,000 years ago, but the thing that we all forget so often is that He's here right now, too. He's right here with me. He's right there with you every single moment of every single day.",
    year: 2026,
    sourceTitle: "The Christian Post: Chris Pratt urges fans to turn to Jesus this Christmas: 'He's here right now' (Leah MarieAnn Klett, Dec 3, 2026, quoting Pratt's Instagram video)",
    sourceUrl: 'https://www.christianpost.com/news/chris-pratt-urges-fans-to-turn-to-jesus-this-christmas.html',
  },
  {
    id: 'dosunmu-credit-to-jesus-2026',
    person: 'Ayo Dosunmu (Minnesota Timberwolves guard)',
    quote: "I can't and won't take this moment for granted … I'm blessed. I give all the credit to Jesus Christ.",
    year: 2026,
    sourceTitle: "Sports Spectrum: Ayo Dosunmu thriving for Minnesota Timberwolves, while faith in Jesus is 'very important to me' (Kevin Mercer, Dec 1, 2026, quoting his 2026 playoff press conference)",
    sourceUrl: 'https://sportsspectrum.com/sport/basketball/2026/12/01/ayo-dosunmu-timberwolves-faith-jesus-very-important/',
  },
  {
    id: 'demore-barnes-lord-has-other-work-2026',
    person: 'Demore Barnes (actor, Star Trek: Strange New Worlds)',
    quote: "I don't need to be the one to change the climate for other people. That's not my responsibility. The Lord has other work for me.",
    year: 2026,
    sourceTitle: 'CBN News: Demore Barnes Lands a New Star Trek Role, but Faith Role Comes First (Jackson Harris, Dec 9, 2026)',
    sourceUrl: 'https://cbn.com/news/entertainment/demore-barnes-lands-new-star-trek-role-faith-role-comes-first',
  },
  {
    id: 'bo-nix-salvation-in-jesus-2026',
    person: 'Bo Nix (Denver Broncos QB)',
    quote: "I believe that I have salvation in Jesus. One day, like everybody, I’m gonna [die], and I feel strong that I’m gonna go be with Jesus.",
    year: 2026,
    sourceTitle: "Sports Spectrum: Denver Broncos QB Bo Nix has big game after emotional week, knows 'I have salvation in Jesus' (Kevin Mercer, Dec 7, 2026, quoting his Dec 2, 2026 media remarks)",
    sourceUrl: 'https://sportsspectrum.com/sport/football/2026/12/07/denver-broncos-bo-nix-big-game-salvation-jesus/',
  },
  {
    id: 'hudson-woman-of-faith-vatican-2026',
    person: 'Jennifer Hudson',
    quote: 'Faith is hope, you know. Iʼm a woman of faith, and that is the thing that has blessed me and led me through my every trial and every tribulation of my life.',
    year: 2026,
    sourceTitle: 'EWTN Vatican: Jennifer Hudson highlights faith ahead of Vatican Christmas Concert (Holy See Press Office press conference, Dec 4, 2026)',
    sourceUrl: 'https://ewtnvatican.com/articles/jennifer-hudson-highlights-faith-ahead-of-vatican-christmas-concert',
  },
  {
    id: 'langley-god-loves-us-railbird-2026',
    person: 'Ella Langley',
    quote: 'The fact that we have a God that loves us is why you are good enough today. You will always be good enough.',
    year: 2026,
    sourceTitle: "Movieguide: Ella Langley Reminds Fans 'We Have a God That Loves Us' (June 12, 2026, quoting her Railbird Festival set in Lexington, KY, via Fox News)",
    sourceUrl: 'https://www.movieguide.org/news-articles/ella-langley-reminds-fans-we-have-a-god-that-loves-us.html',
  },
  {
    id: 'brandon-lake-wrong-picture-of-jesus-2026',
    person: 'Brandon Lake',
    quote:
      "This song is for anyone who's ever had the wrong picture of Jesus. He's full of grace, and He's especially fond of the misfits.",
    year: 2026,
    sourceTitle: 'Instagram, on "The Jesus I Know Now" (via Air1, Apr 2026)',
    sourceUrl:
      'https://www.air1.com/faith/closer-look/music-news/brandon-lake-lainey-wilson-release-country-worship-song-the-jesus-i-know-now-14060',
  },
  {
    id: 'anthony-richardson-keep-trusting-him-2026',
    person: 'Anthony Richardson (Indianapolis Colts QB)',
    quote:
      "I just try to keep my faith in God, keep trusting Him. That's the easiest part for me, just keep trusting in Him because I already know He has everything laid out.",
    year: 2026,
    sourceTitle: 'Sports Spectrum (postgame remarks, Dec 2026)',
    sourceUrl:
      'https://sportsspectrum.com/sport/football/2026/12/14/colts-anthony-richardson-praising-god-adversity-3-td/',
  },
  {
    id: 'taye-diggs-baby-jesus-heart-2026',
    person: 'Taye Diggs',
    quote:
      "I love those moments because those are the moments, surprisingly so, that brought it into my heart. They reminded me how real these moments were, and that’s when you kind of can connect or reconnect.",
    year: 2026,
    sourceTitle: 'Fox News Digital interview on “The Chosen: The Three Kings” (Dec 2026)',
    sourceUrl:
      'https://www.foxnews.com/entertainment/taye-diggs-church-rules-regulations-pushed-away-reconnected-faith',
  },
  {
    id: 'jennifer-hudson-greatest-gift-christ-2026',
    person: 'Jennifer Hudson',
    quote:
      "The greatest gift they gave us was Christ. And so that's what I lean on each and every day.",
    year: 2026,
    sourceTitle: 'Holy See Press Office remarks, via OSV News (Dec 2026)',
    sourceUrl:
      'https://www.osvnews.com/jennifer-hudson-says-christ-is-the-greatest-gift-ahead-of-vatican-christmas-concert-with-pope-leo/',
  },
  {
    id: 'frankie-muniz-live-for-jesus-christ-2025',
    person: 'Frankie Muniz',
    quote:
      "Happy Sunday! I am proud to say I live for Jesus Christ. Who's with me?",
    year: 2025,
    sourceTitle: 'X post, via EWTN Great Britain / ChurchPOP (Nov 2025)',
    sourceUrl:
      'https://ewtn.co.uk/chpop-actor-frankie-muniz-makes-public-declaration-of-faith-i-live-for-jesus-christ/',
  },
  {
    id: 'hannah-hidalgo-christ-is-my-everything-2024',
    person: 'Hannah Hidalgo',
    quote:
      "Christ is my everything. He’s my Lord and Savior. He’s the reason that I fight, the reason that I do everything and the reason that I do what I do. He’s just everything in my life, and I wouldn’t be able to do anything without Him.",
    year: 2024,
    sourceTitle: 'Sports Spectrum Podcast (via Sports Spectrum, Dec 2026)',
    sourceUrl:
      'https://sportsspectrum.com/sport/basketball/2026/12/15/notre-dame-hannah-hidalgo-scoring-christ-everything/',
  },
  {
    id: 'maxence-lacroix-grow-with-christ-2026',
    person: 'Maxence Lacroix',
    quote:
      "For a football player, of course to be injured is not a good moment, but I don’t take it like a bad moment. I take it also for an opportunity to grow with Christ, because I don’t think it’s negative or it’s bad, this will help you more.",
    year: 2026,
    sourceTitle: 'Chelsea FC official interview (Dec 2026)',
    sourceUrl:
      'https://www.chelseafc.com/en/news/article/lacroix-explains-how-his-faith-helps-him-through-tough-times',
  },
  {
    id: 'joe-henley-moment-without-the-lord-2026',
    person: 'Joe Henley',
    quote:
      "I can’t go a moment of my day without the Lord. I can’t do it. You live a life completely and totally surrendered to the Lord and faithful to Him and serving Him.",
    year: 2026,
    sourceTitle: "Deepest Dream interview (Nov 2026; Season 30 winner of NBC's The Voice)",
    sourceUrl:
      'https://deepestdream.com/the-voice-artist-joe-henley-leans-on-faith-and-family-amid-storied-music-journey/',
  },
  {
    id: 'jaxon-smith-njigba-jesus-is-everything-2026',
    person: 'Jaxon Smith-Njigba',
    quote:
      "Jesus, for me, is everything. This is Who I do it for. I’m here to serve Him and to serve others.",
    year: 2026,
    sourceTitle: 'Sports Spectrum (Super Bowl LX Opening Night press conference, Feb 2026)',
    sourceUrl:
      'https://sportsspectrum.com/sport/football/2026/09/21/seattle-seahawks-jaxon-smith-njigba-3-tds-god-be-glory/',
  },
];
/** Local calendar day-of-year, 0-based (Jan 1 = 0). */
export function dayIndexForDate(date: Date = new Date()): number {
  const start = new Date(date.getFullYear(), 0, 1);
  const current = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor((current.getTime() - start.getTime()) / 86_400_000);
}

/** Pick the quote for a calendar day. Stable for a given local date. */
export function quoteForDay(date: Date = new Date()): FaithQuote {
  if (quotes.length === 0) {
    throw new Error('quotes pool is empty');
  }
  const index = dayIndexForDate(date) % quotes.length;
  return quotes[index];
}
