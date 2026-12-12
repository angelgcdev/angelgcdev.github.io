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
  section: { marginTop: 17, marginHorizontal: 38 },
  heading: {
    color: "#10234c", fontFamily: "Helvetica-Bold", fontSize: 13, lineHeight: 1.15,
    borderLeftWidth: 1.5, borderLeftColor: "#167e80", paddingLeft: 7, marginBottom: 7,
  },
  bold: { fontFamily: "Helvetica-Bold" },
  body: { color: "#334155" },
  entrySeparator: { marginTop: 8, paddingTop: 8, borderTopWidth: 0.5, borderTopColor: "#e2e8f0" },
  entryHeader: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", columnGap: 8, marginBottom: 3 },
  duration: { color: "#475569", fontSize: 10 },
  bulletRow: { flexDirection: "row", paddingLeft: 3, marginBottom: 2 },
  bullet: { width: 11, color: "#167e80" },
  bulletText: { color: "#334155", flex: 1 },
  skill: { marginBottom: 1 },
});

export function CvPdf({ cv }: { cv: Cv }) {
  return (
    <Document title={`CV de ${cv.name} | SAAR`} author={cv.name} language="es-BO">
      <Page size="LETTER" style={styles.page}>
        <CvPdfHeader cv={cv} />

        <View style={styles.section}>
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
                <Text style={styles.bold}>{role} · {organization}</Text>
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
          <Text style={styles.body}>{cv.education.institution} · {cv.education.status}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>{cvHeadings.skills}</Text>
          {[...cv.skills, { label: "Idiomas", value: cv.languages }].map(({ label, value }) => (
            <Text key={label} style={styles.skill}>
              <Text style={styles.bold}>{label} · </Text>
              <Text style={styles.body}>{value}</Text>
            </Text>
          ))}
        </View>
      </Page>
    </Document>
  );
}
