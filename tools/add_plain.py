# One-off: adds the plain-language ("Vue RH") layer to data.json.
import json, io
P = 'data.json'
d = json.load(open(P, encoding='utf8'))

plain = [
 ("Une plateforme où les membres d'une communauté votent et décident ensemble, sans chef central, avec sa propre monnaie de récompense.", "A platform where community members vote and decide together, with no central boss, and earn their own reward currency."),
 ("Un outil qui repère si une photo de visage a été truquée par une IA (« deepfake »).", "A tool that spots whether a face photo was faked by AI (a \"deepfake\")."),
 ("Mon mémoire de Master : comment une entreprise utilise l'IA de façon légale, éthique et contrôlée.", "My Master's thesis: how a company can use AI legally, ethically and under control."),
 ("Un « veilleur » qui enregistre en continu tout ce qui se passe sur six blockchains et le rend consultable.", "A \"watchman\" that continuously records what happens on six blockchains and makes it searchable."),
 ("Un service qui trouve le meilleur taux pour échanger une cryptomonnaie contre une autre, en une seule étape.", "A service that finds the best rate to swap one cryptocurrency for another, in a single step."),
 ("Tout le système d'une application de virements : le site client, l'outil interne des équipes et le paiement en ligne.", "The whole system behind a money-transfer app: the customer site, the staff back-office and online payment."),
 ("Aide les candidats à adapter leur CV pour qu'il passe les filtres automatiques des recruteurs.", "Helps candidates tailor their CV so it gets through recruiters' automatic filters."),
 ("Rédige un devis professionnel en quelques minutes, avec l'aide de l'IA.", "Writes a professional quote in minutes, with AI help."),
 ("Transforme une photo de produit prise au téléphone en photo propre, prête pour une boutique en ligne.", "Turns a phone snapshot of a product into a clean, shop-ready photo."),
 ("Prépare en un clic des posts et leurs images pour LinkedIn, X et Instagram.", "Drafts posts and matching images for LinkedIn, X and Instagram in one click."),
 ("Aide les recruteurs à trier plus vite les candidatures grâce à l'IA.", "Helps recruiters sort applications faster with AI."),
 ("Monte une vidéo à votre place à partir de vos rushs.", "Edits a video for you from your raw footage."),
 ("Une place de marché qui met en relation freelances et clients, sans prendre de commission.", "A marketplace connecting freelancers and clients, with no commission taken."),
 ("Permet à chacun de créer son site portfolio en quelques clics.", "Lets anyone build their portfolio website in a few clicks."),
 ("Une plateforme d'articles et d'informations rédigés avec l'aide de l'IA.", "A news and content platform written with AI assistance."),
 ("8 sites web livrés à des petites entreprises, dont une boutique en ligne, de la maquette à la mise en ligne.", "8 websites delivered to small businesses, including an online shop, from mockup to launch."),
 ("Une collection de petits outils pratiques pour les créateurs et les développeurs.", "A collection of handy little tools for creators and developers."),
 ("Un GPS qui parle avec une vraie voix humaine, dans des langues que les GPS classiques ne savent pas parler.", "A GPS that speaks with a real human voice, in languages regular GPS apps can't speak."),
 ("Une appli mobile pour organiser un événement de A à Z : programme, invités, prestataires, matériel, équipe.", "A mobile app to run an event end to end: schedule, guests, suppliers, equipment, team."),
 ("Une application multilingue disponible sur Android et iPhone.", "A multilingual app available on Android and iPhone."),
 ("Logiciel pour agences immobilières : suivi des ventes, prospection et publication d'annonces, avec son appli mobile.", "Software for real-estate agencies: sales tracking, prospecting and listing publication, with a mobile app."),
 ("Site de réservation en ligne pour des praticiens du bien-être (naturopathes, sophrologues…).", "Online booking site for wellness practitioners."),
 ("Un tableau de bord qui aide les industriels à mesurer et réduire leurs émissions de CO₂.", "A dashboard that helps manufacturers measure and cut their CO₂ emissions."),
 ("J'ai corrigé des bugs dans le logiciel public d'une blockchain, utilisé par toute sa communauté.", "I fixed bugs in a blockchain's public software, used by its whole community."),
 ("J'ai réparé un outil de paiement en ligne d'un prestataire français, qui plantait sur les serveurs récents.", "I repaired a French payment provider's online payment kit, which crashed on recent servers."),
 ("J'ai monté et je gère le serveur qui fait tourner les sites et outils de toute une équipe : 21 sites sécurisés.", "I built and run the server hosting a whole team's sites and tools: 21 secure websites."),
 ("Chaque modification du code part automatiquement en test puis en ligne, sans manipulation manuelle risquée.", "Every code change goes to testing then live automatically, with no risky manual steps."),
 ("Des rapports clients générés automatiquement, aux couleurs du client, toujours à jour.", "Client reports generated automatically, in the client's brand colours, always up to date."),
 ("Mesure ce que coûte réellement l'usage d'un assistant IA par une équipe de développeurs.", "Measures what an AI coding assistant really costs a dev team."),
 ("Une base de notes organisée pour qu'une IA s'y retrouve, et qui se transforme en PDF ou en cours.", "A note library organised so an AI can find its way, and that turns into PDFs or courses."),
]
assert len(plain) == len(d['projects'])
for p, (fr, en) in zip(d['projects'], plain):
    p['plain'] = {'fr': fr, 'en': en}

labels = {'web3': ('Blockchain & finance', 'Blockchain & finance'), 'ai': ('Intelligence artificielle', 'Artificial intelligence'),
          'vision': ("Analyse d'images", 'Image analysis'), 'saas': ('Produits en ligne', 'Online products'),
          'infra': ('Serveurs & fiabilité', 'Servers & reliability'), 'oss': ('Contributions publiques', 'Public contributions')}
for f in d['projectFilters']:
    if f['id'] in labels:
        f['label'] = {'fr': labels[f['id']][0], 'en': labels[f['id']][1]}

skill_plain = [
 ("Faire apprendre à une machine : reconnaître une image, comprendre un texte, parler.", "Teaching machines to recognise images, understand text, speak."),
 ("Utiliser l'IA dans les règles : loi européenne, éthique, contrôle des risques.", "Using AI by the rules: EU law, ethics, risk control."),
 ("Tout ce que l'utilisateur voit et touche à l'écran.", "Everything the user sees and touches on screen."),
 ("La « salle des machines » : calculs, données, sécurité.", "The engine room: logic, data, security."),
 ("Organiser un logiciel pour qu'il reste solide et facile à faire évoluer.", "Structuring software so it stays solid and easy to evolve."),
 ("Les registres numériques partagés derrière les cryptomonnaies.", "The shared digital ledgers behind cryptocurrencies."),
 ("Stocker et retrouver l'information de façon fiable.", "Storing and retrieving information reliably."),
 ("Collecter automatiquement des données sur le web et les nettoyer.", "Collecting web data automatically and cleaning it up."),
 ("Sites vitrines et boutiques en ligne faciles à gérer pour le client.", "Showcase sites and online shops clients can manage themselves."),
 ("Mettre en ligne et garder les services allumés, 24 h/24.", "Putting services online and keeping them up 24/7."),
 ("Travailler avec des assistants IA pour livrer plus vite, sans perdre en qualité.", "Working with AI assistants to ship faster without losing quality."),
 ("Les outils du quotidien pour collaborer et livrer.", "Everyday tools to collaborate and deliver."),
]
assert len(skill_plain) == len(d['skills'])
for s, (fr, en) in zip(d['skills'], skill_plain):
    s['plain'] = {'fr': fr, 'en': en}

d['profile']['plainTagline'] = {
 'fr': "Je crée des sites, des applications et des outils d'intelligence artificielle qui font gagner du temps aux équipes — et je sais l'expliquer simplement.",
 'en': "I build websites, apps and artificial-intelligence tools that save teams time — and I can explain them in plain words."}

d['nutshell'] = {
 'cards': [
  {'emoji': '🛠️', 'title': {'fr': 'Ce que je fais', 'en': 'What I do'},
   'text': {'fr': "Je transforme une idée ou un besoin métier en outil numérique qui marche : site, application mobile, logiciel interne, assistant IA.", 'en': "I turn an idea or a business need into a working digital tool: website, mobile app, internal software, AI assistant."}},
  {'emoji': '🤝', 'title': {'fr': 'Comment je travaille', 'en': 'How I work'},
   'text': {'fr': "J'écoute d'abord, je pose les bonnes questions, puis je livre par petites étapes visibles. Pas de jargon en réunion.", 'en': "I listen first, ask the right questions, then deliver in small visible steps. No jargon in meetings."}},
  {'emoji': '🚀', 'title': {'fr': 'Ce que ça vous apporte', 'en': 'What you get'},
   'text': {'fr': "Un profil autonome de bout en bout : de la discussion avec le métier jusqu'à la mise en ligne et au suivi.", 'en': "Someone autonomous end to end: from talking with the business to going live and follow-up."}}
 ],
 'facts': [
  {'fr': "7 ans d'expérience, en entreprise, en freelance et comme associé", 'en': '7 years of experience: in-house, freelance and as a partner'},
  {'fr': "Master « Chef de projet IA & Big Data »", 'en': 'MSc "AI & Big Data Project Manager"'},
  {'fr': "Formateur : 5 formations données sur l'IA et le web", 'en': 'Trainer: 5 courses taught on AI and the web'},
  {'fr': 'Basé à Bordeaux · ouvert au télétravail', 'en': 'Based in Bordeaux · open to remote'}
 ],
 'glossary': [
  {'term': 'Fullstack', 'def': {'fr': "Je m'occupe à la fois de ce qu'on voit à l'écran et de ce qui tourne en coulisses.", 'en': 'I handle both what you see on screen and what runs behind the scenes.'}},
  {'term': 'IA / LLM', 'def': {'fr': "Des programmes qui comprennent et rédigent du texte, comme ChatGPT.", 'en': 'Programs that understand and write text, like ChatGPT.'}},
  {'term': 'API', 'def': {'fr': "Une « prise » qui permet à deux logiciels de se parler.", 'en': 'A "socket" that lets two pieces of software talk.'}},
  {'term': 'Web3 / Blockchain', 'def': {'fr': "Un registre numérique partagé et infalsifiable, base des cryptomonnaies.", 'en': 'A shared, tamper-proof digital ledger, the basis of cryptocurrencies.'}},
  {'term': 'DevOps', 'def': {'fr': "Mettre un logiciel en ligne et le garder allumé, automatiquement.", 'en': 'Putting software online and keeping it running, automatically.'}},
  {'term': 'SaaS', 'def': {'fr': "Un logiciel qu'on utilise dans le navigateur, par abonnement.", 'en': 'Software you use in the browser, by subscription.'}},
  {'term': 'Open source', 'def': {'fr': "Du code public que tout le monde peut lire et améliorer.", 'en': 'Public code anyone can read and improve.'}}
 ]
}
json.dump(d, open(P, 'w', encoding='utf8', newline='\n'), ensure_ascii=False, indent=2)
print('ok')

# --- experience summaries (second pass) ---
d = json.load(open(P, encoding='utf8'))
jobs = {
 'Econumerica': ("Je dirige la partie technique : je conçois les outils internes, des assistants IA (dont un assistant vocal) et je mets le tout en ligne.", "I lead the technical side: I design internal tools, AI assistants (including a voice assistant) and put it all online."),
 'Amiltone': ("En société de conseil, j'ai fait évoluer la plateforme d'une banque en ligne et relu le code de l'équipe.", "At a consulting firm, I evolved an online bank's platform and reviewed the team's code."),
 'TEHTRIS': ("Chez un éditeur de cybersécurité, j'ai rendu l'interface plus claire et plus agréable, dans une équipe passée de 2 à 10.", "At a cybersecurity software company, I made the interface clearer and nicer to use, in a team that grew from 2 to 10."),
 "Tony's Tech": ("Mon auto-entreprise, que je mène en parallèle d'Econumerica. J'ai commencé par 7 sites et une boutique en ligne pour des petites entreprises. Aujourd'hui, je crée aussi mes propres outils : un site gratuit pour réclamer l'indemnité d'un vol retardé, un standard téléphonique tenu par une IA, un outil de sauvegarde de sites et des jeux pour apprendre l'IA et le développement web.", "My own business, which I run alongside Econumerica. I started with 7 websites and an online shop for small businesses. Today I also build my own tools: a free site to claim compensation for a delayed flight, an AI phone receptionist, a website backup tool and games that teach AI and web development."),
 'Solvarea': ("En alternance : maintenance de l'intranet et automatisation de la collecte de candidatures.", "Apprenticeship: maintaining the intranet and automating the collection of job applications."),
}
for e in d['experience']:
    fr, en = jobs[e['company']]
    e['plain'] = {'fr': fr, 'en': en}
json.dump(d, open(P, 'w', encoding='utf8', newline='\n'), ensure_ascii=False, indent=2)
print('jobs ok')
