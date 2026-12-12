import { Image as PdfImage, Link, StyleSheet, Text, View } from "@react-pdf/renderer";
import { cvContactIcons, cvPortfolio, cvPortraitPath } from "@/lib/cv-presentation";
import type { Cv } from "@/types/cv";

const styles = StyleSheet.create({
  header: {
    flexDirection: "row", alignItems: "center", gap: 14,
    paddingHorizontal: 32, paddingVertical: 19,
    backgroundColor: "#10234c", borderBottomWidth: 2.5, borderBottomColor: "#5eece3",
  },
  portrait: {
    position: "relative", width: 72, height: 72, flexShrink: 0, borderRadius: 36,
    borderWidth: 0.75, borderColor: "#5eece3", backgroundColor: "#294974", overflow: "hidden",
  },
  photo: { position: "absolute", width: 132, height: 165, left: -30, top: 0 },
  identity: { flex: 1 },
  name: { color: "#f3f6ff", fontFamily: "Helvetica-Bold", fontSize: 22, lineHeight: 1.13 },
  title: { color: "#5eece3", fontFamily: "Helvetica-Bold", fontSize: 11.5, marginTop: 4 },
  location: { color: "#afbed8", fontSize: 10, marginTop: 5 },
  contacts: { flexDirection: "row", flexWrap: "wrap", rowGap: 4, marginTop: 5 },
  contact: { width: "50%", flexDirection: "row", alignItems: "center", gap: 5, paddingRight: 5 },
  icon: { width: 14, height: 14, borderRadius: 2 },
  link: { color: "#afbed8", fontSize: 9.8, textDecoration: "underline" },
  portfolio: { width: 116, flexShrink: 0, alignItems: "center" },
  qr: { width: 72, height: 72 },
  qrLabel: { color: "#f3f6ff", fontFamily: "Helvetica-Bold", fontSize: 9.5, marginTop: 4 },
  qrLink: { color: "#afbed8", fontSize: 7.8, textDecoration: "underline" },
});

export function CvPdfHeader({ cv }: { cv: Cv }) {
  return (
    <View style={styles.header} wrap={false}>
      <View style={styles.portrait}>
        <PdfImage src={cvPortraitPath} style={styles.photo} />
      </View>
      <View style={styles.identity}>
        <Text style={styles.name}>{cv.name}</Text>
        <Text style={styles.title}>{cv.title}</Text>
        <Text style={styles.location}>{cv.location}</Text>
        <View style={styles.contacts}>
          {cv.contact.map(({ href, label, service }) => (
            <View key={href} style={styles.contact}>
              {service && <PdfImage src={cvContactIcons[service].src} style={styles.icon} />}
              <Link src={href} style={styles.link}>{label}</Link>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.portfolio}>
        <PdfImage src={cvPortfolio.qrSrc} style={styles.qr} />
        <Text style={styles.qrLabel}>{cvPortfolio.label}</Text>
        <Link src={cvPortfolio.href} style={styles.qrLink}>{new URL(cvPortfolio.href).hostname}</Link>
      </View>
    </View>
  );
}
