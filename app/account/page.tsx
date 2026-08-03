import { requireChatGPTUser,chatGPTSignOutPath } from "../chatgpt-auth";
import { currentProfile } from "../../lib/current-user";
import AccountManager from "./AccountManager";
export const dynamic="force-dynamic";
export default async function AccountPage(){await requireChatGPTUser("/account");const profile=await currentProfile();if(!profile)return null;return <main className="portal"><header className="portal-head"><a href="/" className="portal-logo">MILLIY <b>MARKET</b></a><nav><a href="/">В магазин</a>{profile.role==="admin"&&<a href="/admin">Админ-панель</a>}<a href={chatGPTSignOutPath("/")}>Выйти</a></nav></header><section className="portal-content"><div className="portal-title"><span>ЛИЧНЫЙ КАБИНЕТ</span><h1>Здравствуйте, {profile.fullName||profile.email}</h1><p>Управляйте профилем, адресами и заказами в одном месте.</p></div><AccountManager initialProfile={profile}/></section></main>}
