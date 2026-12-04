import { Box, Typography } from "@mui/material";
import LayoutUnauthenticated from "../../components/layouts/LayoutUnauthenticated";
import Footer from "../../components/footer/footer";
import { sixte, rule } from "../../themes/sixte";
import SectionHeading from "../../components/vitrine/SectionHeading";

const textSx = {
    flex: '1 1 auto',
    fontSize: { xs: '1rem', md: '1.1rem' },
    lineHeight: 1.7,
    color: sixte.ink,
    textAlign: 'left',
};

// Cadre blanc contenant le logo d'un partenaire
const logoBoxSx = {
    flex: '0 0 auto',
    width: { xs: '100%', md: '18rem' },
    height: { xs: '10rem', md: '14rem' },
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: sixte.white,
    border: rule,
    padding: '1.5rem',
    boxSizing: 'border-box',
};

const Sponsor = () => {
    const isDarkMode = false;

    return (
        <LayoutUnauthenticated isDarkMode={isDarkMode}>
            <Box sx={{ backgroundColor: sixte.cream }}>
               <Box sx={{ maxWidth: '1200px', margin: '0 auto', padding: { xs: '9rem 1.25rem 4rem', md: '11rem 3rem 5rem' } }}>
                   <SectionHeading align="left" title="Nos Partenaires" />

                   {/* Red Bull Section */}
                   <Box sx={{
                       display:'flex',
                       alignItems: "center",
                       gap: { xs: '1.5rem', md: '3rem' },
                       padding: { xs: '2rem 0', md: '3rem 0' },
                       borderTop: rule,
                       flexDirection: { xs: 'column', md: 'row' }
                   }}>
                       <Box sx={logoBoxSx}>
                           <Box
                               component="img"
                               src="/images/redbull_logo.png"
                               alt="Red Bull Logo"
                               sx={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                           />
                       </Box>
                       <Box sx={textSx}>
Red Bull est une entreprise
autrichienne fondée en 1984 par Dietrich
Mateschitz et Chaleo Yoovidhya, mondialement connue pour son
emblématique boisson énergisante. Elle a révolutionné l'industrie
des boissons en lançant le premier produit énergisant de grande
consommation en 1987, avec pour slogan "Red Bull donne des ailes".
Au-delà de ses produits,
Red Bull est une marque à forte identité,
associée à l'innovation, l'audace et la performance. Elle s'investit
dans le sponsoring sportif, les événements extrêmes, les associations étudiantes et détient des
équipes de renom comme Red Bull Racing en Formule 1 et des clubs de
football tels que le RB Leipzig. Son influence dépasse le simple domaine
des boissons, en faisant une référence incontournable dans le lifestyle et le sport.
                       </Box>
                   </Box>

                   {/* Lydia Section */}
                   <Box sx={{
                       display:'flex',
                       alignItems: "center",
                       gap: { xs: '1.5rem', md: '3rem' },
                       padding: { xs: '2rem 0', md: '3rem 0' },
                       borderTop: rule,
                       borderBottom: rule,
                       flexDirection: { xs: 'column-reverse', md: 'row' }
                   }}>
                       <Box sx={textSx}>
Lydia est une entreprise française fondée en 2013 par Cyril Chiche et
Antoine Porte, spécialisée dans les solutions de paiement mobile. Initialement
connue pour son application permettant d’effectuer des paiements entre particuliers
de manière simple et rapide, Lydia s’est rapidement imposée comme un acteur majeur de la fintech en France.
Aujourd’hui, Lydia propose une large gamme de services financiers : gestion de comptes bancaires,
paiements sans contact, cartes bancaires virtuelles, prêts instantanés, et même des solutions d’épargne.
Plébiscitée par les jeunes générations, elle se distingue par son interface intuitive et sa capacité à
innover dans le secteur des paiements numériques. Avec des millions d’utilisateurs en Europe, Lydia
continue de redéfinir la manière dont nous interagissons avec l'argent au quotidien.
                       </Box>
                       <Box sx={logoBoxSx}>
                           <Box
                               component="img"
                               src='/images/logo_lydia.png'
                               alt='Logo Lydia'
                               sx={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                           />
                       </Box>
                   </Box>

                   <Box sx={{
                       display:'flex',
                       alignItems:'center',
                       marginTop: "3rem",
                       fontSize: { xs: '1rem', md: '1.2rem' },
                       flexDirection: { xs: 'column', sm: 'row' },
                       gap: 1,
                   }}>
                       <Typography component="span" sx={{ color: sixte.ink, fontWeight: 700, fontSize: 'inherit' }}>Contact partenaires:</Typography>{' '}
                       <Box
                           component="a"
                           href="mailto:contact-partenaires@cs-sports.fr"
                           target="_blank"
                           rel="noreferrer"
                           sx={{ color: sixte.blue, fontWeight: 700, textUnderlineOffset: '3px', '&:hover': { color: sixte.pink } }}
                       >
                           contact-partenaires@cs-sports.fr
                       </Box>
                   </Box>
               </Box>
               <Footer/>

            </Box>
        </LayoutUnauthenticated>
    );
};

export default Sponsor;
