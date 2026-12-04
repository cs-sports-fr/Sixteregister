import React, { useState } from 'react';
import { Box, Typography, Collapse, Link, Button } from '@mui/material';
import LayoutUnauthenticated from '../../components/layouts/LayoutUnauthenticated';
import Footer from '../../components/footer/footer';
import AddIcon from '@mui/icons-material/Add';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import { sixte, fonts, rule } from '../../themes/sixte';
import SectionHeading, { Accent } from '../../components/vitrine/SectionHeading';

// Style commun des textes de réponse
const answerSx = {
    color: sixte.ink,
    fontSize: { xs: '1rem', md: '1.1rem' },
    lineHeight: 1.8,
};

// Mise en avant des prix
const priceStyle = { color: sixte.blue, fontWeight: 800 };

const downloadButtonSx = {
    width: 'fit-content',
    height: 'auto',
    backgroundColor: sixte.pink,
    color: sixte.white,
    borderRadius: '2px',
    fontWeight: 700,
    letterSpacing: '0.04em',
    padding: '0.75rem 1.5rem',
    gap: '0.5rem',
    '&:hover': {
        backgroundColor: sixte.pinkDeep,
    },
};

const mailLinkSx = {
    color: sixte.blue,
    fontWeight: 700,
    textDecorationColor: sixte.blue,
    textUnderlineOffset: '3px',
    wordBreak: 'break-all',
    '&:hover': { color: sixte.pink, textDecorationColor: sixte.pink },
};

const FaqPractical = () => {
    const isDarkMode = false;
    const [expandedIndices, setExpandedIndices] = useState([]);

    const handleExpandClick = (index) => {
        setExpandedIndices((prevIndices) =>
            prevIndices.includes(index)
                ? prevIndices.filter((i) => i !== index)
                : [...prevIndices, index]
        );
    };

    const faqEntries = [
        {
            question: "Règlements officiels du tournoi",
            answer: (
                <Box>
                    <Typography sx={{ ...answerSx, marginBottom: '1.5rem' }}>
                        Consultez les règlements officiels du tournoi pour connaître toutes les modalités de participation :
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: '1rem' }}>
                        <Button
                            variant="contained"
                            href="/CGI/Reglement_F_2026_SIXTE.pdf"
                            target="_blank"
                            sx={downloadButtonSx}
                        >
                            <FileDownloadOutlinedIcon /> Télécharger le Règlement Féminin 2026
                        </Button>
                        <Button
                            variant="contained"
                            href="/CGI/Reglement_M_2026_SIXTE.pdf"
                            target="_blank"
                            sx={downloadButtonSx}
                        >
                            <FileDownloadOutlinedIcon /> Télécharger le Règlement Masculin 2026
                        </Button>
                    </Box>
                </Box>
            )
        },
        {
            question: "Déroulement de la journée",
            answer: (
                <Typography sx={answerSx}>
                    Le Tournoi se déroule sur toute la journée avec 32 équipes pour les hommes et 12 pour les femmes. Le matin se jouera la phase de poule, et l&apos;après-midi auront lieu la phase finale et le tournoi de consolantes.
                    Entre-temps, vous aurez l&apos;occasion de reprendre des forces avec un repas chaud de qualité.
                    L&apos;après-midi, vous aurez aussi la possibilité d&apos;une visite exceptionnelle du musée des Bleus,
                    prendre des photos devant la coupe du monde...
                </Typography>
            )
        },
        {
            question: "Comment accéder aux infrastructures ? ",
            answer: (
                <Box>
                    <Typography sx={{ ...answerSx, mb: 2 }}>
                        L&apos;organisation ne prévoit pas de moyens de transports pour rejoindre le tournoi ;
                        les participants doivent se rendre en voiture ou en car sur place
                        (Château de Montjoye, 78120 Clairefontaine-en-Yvelines) (parking disponible).
                    </Typography>
                    <Box sx={{ width: '100%', height: '400px', border: rule }}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2637.6111544623736!2d1.9163921766155874!3d48.617285971300426!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e42f49b781a471%3A0xf4de842ec780a674!2sCentre%20National%20du%20Football!5e0!3m2!1sfr!2sfr!4v1734372630446!5m2!1sfr!2sfr"
                            width="100%"
                            height="100%"
                            style={{ border: 0, display: 'block' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </Box>
                </Box>
            )
        },
        {
            question: "Quel sont les tarifs et qu'incluent-ils ? ",
            answer: (
                <Typography sx={answerSx}>
                    L&apos;inscription au tournoi est de <strong style={priceStyle}>48€</strong> par participant.
                    <br />
                    Pour les boursiers, elle s&apos;élève à <strong style={priceStyle}>30€</strong> sous présentation du justificatif.
                    <br />
                    Pour les électrocentraliens, elle s&apos;élève à <strong style={priceStyle}>37€</strong> sous présentation du justificatif.
                    <br />
                    <br />

                    Elle inclut la collation du matin, le repas, la visite du musée ou vestiaire des bleus et le tournoi
                    avec ses diverses activités.
                </Typography>
            )
        },
        {
            question: "Est-ce que les coachs et les supporters peuvent venir ?",
            answer: (
                <Typography sx={answerSx}>
                    Les coachs et les supporters <strong>ne peuvent pas</strong> venir au Sixte, seuls les
                    joueurs étudiants le peuvent en s&apos;inscrivant en équipe sur le site.
                </Typography>
            )
        },
        {
            question: "Combien d’équipes une école peut-elle inscrire ?",
            answer: (
                <Typography sx={answerSx}>
                    Une école peut inscrire au plus deux équipes dans le tournoi féminin et deux dans le
                    tournoi masculin. Si elle en inscrit deux dans un tournoi, l&apos;équipe &quot;deux&quot; restera en
                    liste d&apos;attente et ne pourra être validée avant le 15 janvier, date à laquelle elle
                    pourra être validée si son dossier est complet (paiement + chartes) et s&apos;il reste
                    de la place.
                </Typography>
            )
        },
        {
            question: "L’inscription sur le site me réserve-t-elle la place ?",
            answer: (
                <Typography sx={answerSx}>
                    L&apos;inscription ne peut être validée qu&apos;une fois toutes les chartes signées
                    et les justificatifs de bourse envoyés par mail, l&apos;inscription seule ne réserve pas la place.
                </Typography>
            )
        },
        {
            question: "Quel matériel prévoir ?",
            answer: (
                <Typography sx={answerSx}>
                    Le matériel que doivent prévoir les joueurs : chaussures à crampons moulés
                    (les crampons vissés sont interdits sur terrains synthétiques), protège-tibias,
                    ballons d&apos;échauffement (ballons non prêtés).
                </Typography>
            )
        },
        {
            question: "Que propose la buvette ?",
            answer: (
                <Typography sx={answerSx}>
                    La buvette propose des boissons chaudes et froides.
                </Typography>
            )
        },
        {
            question: "Une autre question ?",
            answer: (
                <Typography sx={answerSx}>
                    Envoie un mail à{" "}
                    <Link href="mailto:octave.desurmont@student-cs.fr" sx={mailLinkSx}>
                        octave.desurmont@student-cs.fr
                    </Link>
                    {" "}ou{" "}
                    <Link href="mailto:felicie.tripard@student-cs.fr" sx={mailLinkSx}>
                        felicie.tripard@student-cs.fr
                    </Link>
                </Typography>
            )
        },
    ];

    return (
        <LayoutUnauthenticated isDarkMode={isDarkMode}>
            <Box
                sx={{
                    minHeight: '100vh',
                    backgroundColor: sixte.cream,
                    padding: { xs: '9rem 1.25rem 4rem', md: '11rem 3rem 6rem' },
                }}
            >
                <Box sx={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <SectionHeading align="left" kicker="FAQ" title={<>Infos <Accent>PRATIQUES</Accent></>} />

                    {/* Liste des questions : une ligne par question, séparées par des filets */}
                    <Box sx={{ borderTop: rule }}>
                        {faqEntries.map((item, index) => {
                            const open = expandedIndices.includes(index);
                            return (
                                <Box key={index} sx={{ borderBottom: rule }}>
                                    {/* Question row */}
                                    <Box
                                        onClick={() => handleExpandClick(index)}
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: { xs: '1rem', md: '1.5rem' },
                                            padding: { xs: '1.25rem 0', md: '1.5rem 0' },
                                            cursor: 'pointer',
                                            '&:hover .faq-question': { color: sixte.blue },
                                            '&:hover .faq-icon': { backgroundColor: sixte.pink, borderColor: sixte.pink, color: sixte.white },
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                fontFamily: fonts.display,
                                                fontWeight: 800,
                                                fontSize: { xs: '1.2rem', md: '1.4rem' },
                                                color: sixte.pink,
                                                minWidth: '2rem',
                                            }}
                                        >
                                            {String(index + 1).padStart(2, '0')}
                                        </Typography>
                                        <Typography
                                            className="faq-question"
                                            sx={{
                                                flex: 1,
                                                fontFamily: fonts.display,
                                                fontWeight: 800,
                                                fontSize: { xs: '1.5rem', md: '2rem' },
                                                lineHeight: 1.05,
                                                textTransform: 'uppercase',
                                                color: open ? sixte.blue : sixte.ink,
                                                transition: 'color 0.2s ease',
                                            }}
                                        >
                                            {item.question}
                                        </Typography>
                                        {/* Icône « + » qui tourne en « × » quand la réponse est ouverte */}
                                        <Box
                                            className="faq-icon"
                                            sx={{
                                                flexShrink: 0,
                                                width: '2.5rem',
                                                height: '2.5rem',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                border: open ? `2px solid ${sixte.pink}` : rule,
                                                backgroundColor: open ? sixte.pink : 'transparent',
                                                color: open ? sixte.white : sixte.ink,
                                                transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease',
                                            }}
                                        >
                                            <AddIcon sx={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)', transition: 'transform 0.25s ease' }} />
                                        </Box>
                                    </Box>

                                    {/* Collapsible content */}
                                    <Collapse in={open} timeout="auto" unmountOnExit>
                                        <Box sx={{ pb: '2rem', pl: { xs: 0, sm: '3.5rem' }, pr: { xs: 0, sm: '4rem' } }}>
                                            {item.answer}
                                        </Box>
                                    </Collapse>
                                </Box>
                            );
                        })}
                    </Box>
                </Box>
            </Box>
            <Footer />
        </LayoutUnauthenticated>
    );
};

export default FaqPractical;
