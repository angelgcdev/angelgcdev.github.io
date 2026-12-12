import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { cvHeadings } from "@/lib/cv-presentation";
import type { Cv } from "@/types/cv";
import { CvPdfHeader } from "./cv-pdf-header";

const keepWholeWords = (word: string) => [word];

const styles = StyleSheet.create({
  page: {
    paddingBottom: 30,
    backgroundColor: "#ffffff",
    color: "#0f172a",
    fontFamily: "Helvetica",
    fontSize: 11,
    lineHeight: 1.34,
  },
  section: { marginTop: 15, marginHorizontal: 38 },
  profile: {
    paddingHorizontal: 11, paddingVertical: 8, backgroundColor: "#f2f7fc",
    borderLeftWidth: 1.5, borderLeftColor: "#167e80", borderTopRightRadius: 4, borderBottomRightRadius: 4,
  },
  heading: {
    color: "#10234c", fontFamily: "Helvetica-Bold", fontSize: 13, lineHeight: 1.15,
    marginBottom: 6,
  },
  bold: { color: "#10234c", fontFamily: "Helvetica-Bold" },
  body: { color: "#334155" },
  entrySeparator: { marginTop: 9, paddingTop: 9, borderTopWidth: 0.5, borderTopColor: "#e2e8f0" },
  entryHeader: { flexDirection: "row", alignItems: "baseline", gap: 12, marginBottom: 4 },
  entryIdentity: { flex: 1 },
  organization: { color: "#10234c", fontFamily: "Helvetica-Bold", fontSize: 11.5 },
  role: { color: "#475569", fontSize: 10.5 },
  duration: { color: "#475569", fontSize: 10, flexShrink: 0 },
  bulletRow: { flexDirection: "row", paddingLeft: 3, marginBottom: 2 },
  bullet: { width: 11, color: "#64748b" },
  bulletText: { color: "#334155", flex: 1 },
  skill: { flexDirection: "row", gap: 12, paddingBottom: 2 },
  skillSeparator: { borderTopWidth: 0.5, borderTopColor: "#edf2f7", paddingTop: 2 },
  skillLabel: { color: "#10234c", fontFamily: "Helvetica-Bold", width: 143, flexShrink: 0 },
  skillValue: { color: "#334155", flex: 1 },
});

export function CvPdf({ cv }: { cv: Cv }) {
  return (
    <Document title={`CV de ${cv.name} | SAAR`} author={cv.name} language="es-BO">
      <Page size="LETTER" style={styles.page}>
        <CvPdfHeader cv={cv} />

        <View style={[styles.section, styles.profile]} wrap={false}>
          <Text style={styles.heading}>{cvHeadings.profile}</Text>
          <Text style={styles.body} hyphenationCallback={keepWholeWords}>{cv.profile}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>{cvHeadings.experience}</Text>
          {cv.experience.map(({ role, organization, period, details }, index) => (
            <View
              key={`${organization}-${role}`}
              style={index > 0 ? styles.entrySeparator : undefined}
              wrap={false}
            >
              <View style={styles.entryHeader}>
                <View style={styles.entryIdentity}>
                  <Text style={styles.organization}>{organization}</Text>
                  <Text style={styles.role}>{role}</Text>
                </View>
                <Text style={styles.duration}>{period}</Text>
              </View>
              {details.map((detail) => (
                <View key={detail} style={styles.bulletRow}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText} hyphenationCallback={keepWholeWords}>{detail}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>{cvHeadings.education}</Text>
          <Text style={styles.bold}>{cv.education.program}</Text>
          <Text style={styles.role}>{cv.education.institution} · {cv.education.status}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>{cvHeadings.skills}</Text>
          {[...cv.skills, { label: "Idiomas", value: cv.languages }].map(({ label, value }, index) => (
            <View key={label} style={index > 0 ? [styles.skill, styles.skillSeparator] : styles.skill} wrap={false}>
              <Text style={styles.skillLabel} hyphenationCallback={keepWholeWords}>{label}</Text>
              <Text style={styles.skillValue}>{value}</Text>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
}
