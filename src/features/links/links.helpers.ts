import type { LinkDraft } from "./types/links.types"

export const formatUrl = (url: string) => {
    if (!url.startsWith("https://") && !url.startsWith("http://")) {
        return "http://" + url
    }
    return url
}

export const validateLinks = (links: LinkDraft[]): boolean => {
    return (links.every(n => n.platform !== "" && n.url !== ""))
}