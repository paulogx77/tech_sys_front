import { Construction } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

interface PlaceholderPageProps {
  title: string
}

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center justify-center py-16 gap-3 text-muted-foreground">
        <Construction className="w-8 h-8" />
        <p className="font-medium">{title}</p>
        <p className="text-sm">Esta tela será implementada em breve.</p>
      </CardContent>
    </Card>
  )
}
