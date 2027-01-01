import Link from "next/link";
import type {FC, ForwardRefExoticComponent} from "react";
import {GlobalOutlined, LinkedinFilled, GithubOutlined, XOutlined} from "@ant-design/icons";
import {type AntdIconProps} from "@ant-design/icons/es/components/AntdIcon";

import {CurrentYear} from "./CurrentYear";
import styles from "./Footer.module.scss";

interface SocialMedia {
    name: string;
    href: string;
    icon: ForwardRefExoticComponent<Omit<AntdIconProps, "ref">>;
}

export const socialLinks: SocialMedia[] = [
    {
        name: "Portfolio",
        href: "https://keshishyan.vercel.app",
        icon: GlobalOutlined
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/hovhannes-keshishyan",
        icon: LinkedinFilled
    },
    {
        name: "Github",
        href: "https://github.com/HovhannesKeshishyan",
        icon: GithubOutlined
    },
    {
        name: "X",
        href: "https://x.com/hovo1991",
        icon: XOutlined
    },
]

export const Footer: FC = () => {
    return (
        <footer className={styles.footer}>
            <div className={`${styles.footerRow} ${styles.footerRow1}`}>
                <h3>Contacts</h3>
                <ul className={styles.socialMedia}>
                    {socialLinks.map(item => {
                        return (
                            <li key={item.name}>
                                <a href={item.href}
                                   target="_blank"
                                   aria-label={`${item.name} link`}
                                   rel="noopener noreferrer">
                                    <item.icon/>
                                </a>
                            </li>
                        )
                    })}
                </ul>
            </div>
            <div className={`${styles.footerRow} ${styles.footerRow2}`}>
                <Link href="/privacy-policy">Privacy Policy</Link>
                <span>© <CurrentYear serverYear={new Date().getFullYear()}/></span>
                <span>Version {process.env.NEXT_PUBLIC_APP_VERSION}</span>
            </div>
        </footer>
    )
}