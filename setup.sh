# Création du projet (Next.js + Tailwind CSS v4, App Router, dossier src)
npx create-next-app@latest imelda-batamoussi-portfolio --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
cd imelda-batamoussi-portfolio
npm install framer-motion lucide-react

# Ensuite : copier le dossier src/ de ce projet par-dessus celui généré,
# supprimer tailwind.config.ts s'il existe (Tailwind v4 se configure dans globals.css),
# copier .env.example vers .env.local et renseigner les variables.
