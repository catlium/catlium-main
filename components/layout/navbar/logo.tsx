import Link from "next/link"

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-black text-primary-foreground">
        C
      </div>

      <div>
        <p className="text-xl font-black">CatLium</p>

        <p className="text-xs text-muted-foreground">Catalyst for business</p>
      </div>
    </Link>
  )
}
