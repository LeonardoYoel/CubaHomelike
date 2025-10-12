import { getSupabaseServerClient } from "@/lib/supabase-server"
import type { Experience } from "@/lib/types"
import { notFound } from "next/navigation"
import { ExperienceDetails } from "@/components/experience-details"

interface ExperiencePageProps {
  params: Promise<{
    id: string
  }>
}

export default async function ExperiencePage({ params }: ExperiencePageProps) {
  const { id } = await params
  const supabase = await getSupabaseServerClient()

  const { data: experience, error } = await supabase.from("experiences").select("*").eq("id", id).single()

  if (error || !experience) {
    notFound()
  }

  return <ExperienceDetails experience={experience as Experience} />
}
