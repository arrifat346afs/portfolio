import {
  Document,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
  renderToBuffer,
} from "@react-pdf/renderer";
import {
  bio,
  email,
  experience,
  github,
  linkedin,
  name,
  skills,
} from "../data/profile";
import { selectedWork } from "../data/projects";

const styles = StyleSheet.create({
  page: {
    padding: 42,
    fontFamily: "Helvetica",
    fontSize: 10,
    lineHeight: 1.35,
    color: "#233639",
  },
  name: {
    fontFamily: "Helvetica-Bold",
    fontSize: 29,
    lineHeight: 1.15,
    marginBottom: 2,
  },
  role: {
    fontFamily: "Helvetica-Bold",
    fontSize: 14,
    lineHeight: 1.25,
    color: "#234d78",
  },
  contact: { marginTop: 3, marginBottom: 7 },
  heading: {
    fontFamily: "Helvetica-Bold",
    fontSize: 12,
    color: "#234d78",
    borderBottomWidth: 1,
    borderBottomColor: "#abcac4",
    marginTop: 13,
    marginBottom: 5,
    paddingBottom: 2,
  },
  entry: { marginBottom: 6 },
  bold: { fontFamily: "Helvetica-Bold" },
  link: { color: "#234d78" },
});

function ResumeDocument() {
  return (
    <Document title={`${name} — Frontend Engineer`} author={name} language="en">
      <Page size="A4" style={styles.page}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.role}>Frontend Engineer</Text>
        <Text style={styles.contact}>
          Bangladesh ·{" "}
          <Link src={`mailto:${email}`} style={styles.link}>
            {email}
          </Link>
          {" · "}
          <Link src={github} style={styles.link}>GitHub</Link>
          {" · "}
          <Link src={linkedin} style={styles.link}>LinkedIn</Link>
        </Text>
        <Text>{bio}</Text>

        <Text style={styles.heading} minPresenceAhead={36}>
          Experience
        </Text>
        {experience.map(({ role, period, description }) => (
          <View key={`${role}-${period}`} style={styles.entry}>
            <Text style={styles.bold} minPresenceAhead={24}>
              {role} · {period}
            </Text>
            <Text>{description}</Text>
          </View>
        ))}

        {selectedWork.length > 0 && (
          <>
            <Text style={styles.heading} minPresenceAhead={36}>
              Featured projects
            </Text>
            {selectedWork.map((project) => (
              <View key={project.slug} style={styles.entry}>
                <Text style={styles.bold} minPresenceAhead={24}>
                  <Link
                    src={project.source ?? `${github}/${project.repo}`}
                    style={styles.link}
                  >
                    {project.name}
                  </Link>
                  {" · "}
                  {project.stack.slice(0, 4).join(", ")}
                </Text>
                <Text>{project.description} {project.work}</Text>
              </View>
            ))}
          </>
        )}

        <Text style={styles.heading} minPresenceAhead={24}>
          Skills
        </Text>
        {Object.entries(skills).map(([category, list]) => (
          <Text key={category} wrap={false}>
            <Text style={styles.bold}>{category}: </Text>
            {list}
          </Text>
        ))}
      </Page>
    </Document>
  );
}

let pdf: Promise<Uint8Array<ArrayBuffer>> | undefined;

export function resumePdf() {
  pdf ??= renderToBuffer(<ResumeDocument />)
    .then((buffer) => new Uint8Array(buffer))
    .catch((error) => {
      pdf = undefined;
      throw error;
    });
  return pdf;
}
