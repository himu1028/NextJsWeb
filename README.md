Myshop
A modern e-commerce web application built with Next.js, featuring authentication, product highlights, and a dashboard for user management. Deployed at https://scic-delta.vercel.app/.

🚀 Project Description
Myshop is a full-stack e-commerce platform designed to showcase products, allow users to register/login, and manage their profiles and products via a dashboard. It uses Next.js App Router, MongoDB (via Mongoose), and NextAuth for authentication.

🛠️ Setup & Installation
Clone the repository

git clone https://github.com/Ratul8863/SCIC-nexJs.git
cd scic
Install dependencies

pnpm install
# or
npm install
# or
yarn install
Configure environment variables

Copy ENV Example : NEXT_PUBLIC_MONGODB_URI=mongodb+srv://.................. DB_NAME=............ NEXTAUTH_URL=http://localhost:3000 NEXTAUTH_SECRET=yourlongrandomsecret GOOGLE_CLIENT_ID=................................. GOOGLE_CLIENT_SECRET=........................
to .env.local and fill in your MongoDB URI and NextAuth secrets.

Run the development server

pnpm dev
# or
npm run dev
# or
yarn dev
Open in browser

Visit http://localhost:3000
🌐 Route Summary
Route	Description
/	Home page with hero section & featured products
/login	User login page
/register	User registration page
/dashboard	User dashboard overview
/dashboard/profile	User profile management
/dashboard/add-product	Add new product (dashboard)
/products	View all products (if implemented)
/api/auth/[...nextauth]	NextAuth authentication API
/api/productss	Products API (server-side)
📦 Deployment
Live: https://scic-delta.vercel.app/

📚 Learn More
Next.js Documentation
NextAuth Documentation
MongoDB Documentation
