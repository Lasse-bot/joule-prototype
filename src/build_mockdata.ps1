
$bt = [char]96  # backtick character for TypeScript template literals
$sq = [char]39  # single quote character

# German special characters via Unicode code points
# Using distinct names to avoid PowerShell case-insensitive variable collision
$lae = [char]0x00E4  # ä (lowercase a-umlaut)
$loe = [char]0x00F6  # ö (lowercase o-umlaut)
$lue = [char]0x00FC  # ü (lowercase u-umlaut)
$uAe = [char]0x00C4  # Ä (uppercase A-umlaut)
$uOe = [char]0x00D6  # Ö (uppercase O-umlaut)
$uUe = [char]0x00DC  # Ü (uppercase U-umlaut)
$ss  = [char]0x00DF  # ß

$img1 = Get-Content -Path "C:\Users\I776210\joule-ui\src\img1.tmp" -Raw -Encoding UTF8
$img2 = Get-Content -Path "C:\Users\I776210\joule-ui\src\img2.tmp" -Raw -Encoding UTF8
$img1 = $img1.TrimEnd()
$img2 = $img2.TrimEnd()

# Build lines as an array and join with newlines to avoid heredoc encoding issues
$lines = [System.Collections.Generic.List[string]]::new()

$lines.Add("import type { Conversation, AssistantMessage } from './types'")
$lines.Add("")
$lines.Add("export const CONVERSATIONS: Conversation[] = [")
$lines.Add("  { id: 'new', title: 'New Conversation', type: 'empty' },")
$lines.Add("  { id: 'sct', title: 'SCT Roadmap Analyse', type: 'chat' },")
$lines.Add("]")
$lines.Add("")
$lines.Add("const IMAGE1_BASE64 = ``$img1``")
$lines.Add("const IMAGE2_BASE64 = ``$img2``")
$lines.Add("")
$lines.Add("export const TURN1_ASSISTANT: AssistantMessage = {")
$lines.Add("  id: 'a-1',")
$lines.Add("  role: 'assistant',")
$lines.Add("  intro: 'Bez${lue}glich des SCT bin auf dem folgenden Stand:',")
$lines.Add("  cards: [")
$lines.Add("    {")
$lines.Add("      type: 'documentList',")
$lines.Add("      documents: [")
$lines.Add("        { title: 'SCT Roadmap 2024', source: 'SharePoint', date: '2024-01-15' },")
$lines.Add("        { title: 'SCT Strategy Paper', source: 'Confluence', date: '2024-02-20' },")
$lines.Add("        { title: 'SCT Meeting Minutes Q1', source: 'Teams', date: '2024-03-05' },")
$lines.Add("      ],")
$lines.Add("      promptText: 'Welche Dokumente soll ich f${lue}r die Analyse verwenden?',")
$lines.Add("    },")
$lines.Add("    {")
$lines.Add("      type: 'chartImage',")
$lines.Add("      caption: 'SCT Roadmap Timeline 2024-2026',")
$lines.Add("      base64: IMAGE1_BASE64,")
$lines.Add("      sources: [")
$lines.Add("        { title: 'SCT Roadmap 2024', url: 'https://sharepoint.example.com/sct-roadmap' },")
$lines.Add("      ],")
$lines.Add("    },")
$lines.Add("    {")
$lines.Add("      type: 'chartImage',")
$lines.Add("      caption: 'SCT Feature Prioritization Matrix',")
$lines.Add("      base64: IMAGE2_BASE64,")
$lines.Add("      sources: [")
$lines.Add("        { title: 'SCT Strategy Paper', url: 'https://confluence.example.com/sct-strategy' },")
$lines.Add("      ],")
$lines.Add("    },")
$lines.Add("    {")
$lines.Add("      type: 'navButtons',")
$lines.Add("      introText: 'Was m${loe}chten Sie als n${lae}chstes tun?',")
$lines.Add("      buttons: [")
$lines.Add("        { label: 'Disruption Analysis', action: 'disruption' },")
$lines.Add("        { label: 'Roadmap Details', action: 'roadmap' },")
$lines.Add("        { label: 'Empfehlungen', action: 'recommendations' },")
$lines.Add("      ],")
$lines.Add("    },")
$lines.Add("  ],")
$lines.Add("}")
$lines.Add("")
$lines.Add("export const TURN2_ASSISTANT: AssistantMessage = {")
$lines.Add("  id: 'a-2',")
$lines.Add("  role: 'assistant',")

$intro2line1 = "Basierend auf meiner Analyse der SCT-Roadmap und der aktuellen Marktentwicklungen"
$intro2line2 = "habe ich folgende Empfehlungen f${lue}r Sie:"
$intro2line3 = ""
$intro2line4 = "Die Analyse zeigt, dass der SCT in mehreren Bereichen Optimierungspotenzial hat."
$intro2line5 = "Insbesondere die Bereiche Cloud-Integration, KI-gest${lue}tzte Prozesse und"
$intro2line6 = "Nutzererfahrung bieten signifikante Verbesserungsm${loe}glichkeiten."
$intro2 = "$intro2line1`n$intro2line2`n$intro2line3`n$intro2line4`n$intro2line5`n$intro2line6"
$lines.Add("  intro: ``$intro2``,")

$lines.Add("  cards: [")

# Empfehlung 1
$emp1line1 = "Die Migration zu einer Cloud-First Architektur sollte oberste Priorit${lae}t haben."
$emp1line2 = "Dies erm${loe}glicht bessere Skalierbarkeit, reduzierte Infrastrukturkosten und"
$emp1line3 = "schnellere Entwicklungszyklen. Empfohlene Ma${ss}nahmen:"
$emp1line4 = "- Migration der Core-Services zu AWS/Azure"
$emp1line5 = "- Implementierung von CI/CD Pipelines"
$emp1line6 = "- Einf${lue}hrung von Infrastructure as Code"
$emp1text = "$emp1line1`n$emp1line2`n$emp1line3`n$emp1line4`n$emp1line5`n$emp1line6"
$lines.Add("    {")
$lines.Add("      type: 'recommendation',")
$lines.Add("      label: 'Empfehlung 1: Cloud-First Strategie',")
$lines.Add("      fullText: ``$emp1text``,")
$lines.Add("    },")

# Empfehlung 2
$emp2line1 = "Die Integration von KI-Funktionalit${lae}ten in bestehende Prozesse bietet"
$emp2line2 = "erhebliches Effizienzsteigerungspotenzial. Schwerpunkte sollten sein:"
$emp2line3 = "- Automatisierung repetitiver Aufgaben"
$emp2line4 = "- Predictive Analytics f${lue}r bessere Entscheidungsfindung"
$emp2line5 = "- Natural Language Processing f${lue}r Kundenkommunikation"
$emp2text = "$emp2line1`n$emp2line2`n$emp2line3`n$emp2line4`n$emp2line5"
$lines.Add("    {")
$lines.Add("      type: 'recommendation',")
$lines.Add("      label: 'Empfehlung 2: KI-Integration',")
$lines.Add("      fullText: ``$emp2text``,")
$lines.Add("    },")

# Empfehlung 3
$emp3line1 = "Eine nutzerzentrierte ${uUe}berarbeitung der Benutzeroberfl${lae}che kann die"
$emp3line2 = "Akzeptanz und Effizienz deutlich steigern. Empfohlene Ma${ss}nahmen:"
$emp3line3 = "- Durchf${lue}hrung von User Research und Usability Tests"
$emp3line4 = "- Implementierung eines einheitlichen Design Systems"
$emp3line5 = "- Mobile-First Ansatz f${lue}r alle neuen Features"
$emp3text = "$emp3line1`n$emp3line2`n$emp3line3`n$emp3line4`n$emp3line5"
$lines.Add("    {")
$lines.Add("      type: 'recommendation',")
$lines.Add("      label: 'Empfehlung 3: UX-Optimierung',")
$lines.Add("      fullText: ``$emp3text``,")
$lines.Add("    },")

# Empfehlung 4
$emp4line1 = "Die Einf${lue}hrung agiler Methoden kann die Liefergeschwindigkeit und"
$emp4line2 = "Qualit${lae}t erheblich verbessern. Kernpunkte der Transformation:"
$emp4line3 = "- Einf${lue}hrung von Scrum oder SAFe Framework"
$emp4line4 = "- Aufbau cross-funktionaler Teams"
$emp4line5 = "- Etablierung regelm${lae}${ss}iger Retrospektiven und Verbesserungszyklen"
$emp4text = "$emp4line1`n$emp4line2`n$emp4line3`n$emp4line4`n$emp4line5"
$lines.Add("    {")
$lines.Add("      type: 'recommendation',")
$lines.Add("      label: 'Empfehlung 4: Agile Transformation',")
$lines.Add("      fullText: ``$emp4text``,")
$lines.Add("    },")

$lines.Add("  ],")
$lines.Add("}")
$lines.Add("")
$pm_q = "Ich plane die roadmap f${lue}r den SCT (Sales Configuration Tool) und m${loe}chte wissen, was aktuell auf der Roadmap steht und welche strategischen Empfehlungen du mir geben kannst."
$lines.Add("export const PM_QUESTION = '$pm_q'")
$lines.Add("export const DISRUPTION_QUESTION = 'Disruption Analysis'")
$redir = "diese Funktion ist aktuelle noch nicht belegt, bitte Dr${lue}cke auf Disruption Analysis"
$lines.Add("export const REDIRECT_REPLY = '$redir'")

$output = $lines -join "`n"

# Write with UTF-8 encoding (no BOM)
$utf8NoBom = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllText("C:\Users\I776210\joule-ui\src\mockData.ts", $output, $utf8NoBom)

Write-Host "mockData.ts written successfully with UTF-8 encoding"
