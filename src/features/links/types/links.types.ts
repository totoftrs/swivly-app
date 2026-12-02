export type Platform = "github" | "linkedin" | "cv" | "twitter" | "facebook" | "youtube"


export type Link = {
    id: number
    platform: Platform
    url: string
}

export type LinkDraft = Omit<Link, 'platform'> & { platform: Platform | "" }
