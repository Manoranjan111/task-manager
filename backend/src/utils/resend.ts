// import { Resend } from "resend";
// import dotenv from "dotenv";
// dotenv.config();

// if (!process.env.RESEND_API_KEY) {
//   throw new Error("RESEND_API_KEY is not defined in environment variables");
// }

// const resend = new Resend(process.env.RESEND_API_KEY!);

// export const sendEmail = async ({
//   to,
//   subject,
//   html,
// }: {
//   to: string | string[];
//   subject: string;
//   html: string;
// }) => {
//   const { data, error } = await resend.emails.send({
//     from: "Acme <onboarding@resend.dev>",
//     to,
//     subject,
//     html,
//   });
//   if (error) {
//     return console.error({ error });
//   }
//   console.log({ data });
//   return data;
// };
