import { makeStyles } from '@material-ui/core/styles';
import Image from 'next/image';
import React, { useContext } from 'react';
import {
    FaFacebook,
    FaGithub,
    FaLinkedin,
    FaTwitter
} from 'react-icons/fa';
import Typed from 'react-typed';
import { ThemeContext } from '../../contexts/theme-context';
import { headerData } from '../../data/header-data';
import { socialsData } from '../../data/socials-data';
import styles from '../../styles/landing.module.css';
import Link from '../link';

const useStyles = makeStyles((t) => ({
    resumeBtn: {
        color: props => props.theme.primary,
        borderRadius: '30px',
        textTransform: 'inherit',
        textDecoration: 'none',
        width: '150px',
        fontSize: '1rem',
        fontWeight: '500',
        height: '50px',
        border: props => `3px solid ${props.theme.primary}`,
        fontFamily: 'var(--primaryFont)',
        transition: '200ms ease-out',
        backgroundColor: props => props.theme.secondary,
        cursor: 'pointer',
        '&:hover': {
            backgroundColor: props => props.theme.primary,
            color: props => props.theme.secondary,
            border: props => `3px solid ${props.theme.primary}`,
            boxShadow: '0 8px 24px rgba(29, 155, 240, 0.3)',
            transform: 'translateY(-2px)',
        },
        [t.breakpoints.down('sm')]: {
            width: '180px',
        },
    },
    contactBtn: {
        backgroundColor: props => props.theme.primary,
        color: props => props.theme.secondary,
        borderRadius: '30px',
        textTransform: 'inherit',
        textDecoration: 'none',
        width: '150px',
        height: '50px',
        fontSize: '1rem',
        fontWeight: '500',
        fontFamily: 'var(--primaryFont)',
        border: props => `3px solid ${props.theme.primary}`,
        transition: '200ms ease-out',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        '&:hover': {
            backgroundColor: props => props.theme.primary,
            color: props => props.theme.secondary,
            border: props => `3px solid ${props.theme.primary}`,
            boxShadow: '0 8px 24px rgba(29, 155, 240, 0.3)',
            transform: 'translateY(-2px)',
        },
        [t.breakpoints.down('sm')]: {
            display: 'none',
        },
    },
}));


function Landing() {
    const { theme, drawerOpen } = useContext(ThemeContext);

    const classes = useStyles({ theme });

    return (
        <div className={styles.landing} style={{
            backgroundColor: theme.quaternary
        }}>
            <div className={styles.landingContainer}>
                <div
                    className={styles.landingContainerLeft}
                    style={{ backgroundColor: theme.quaternary }}
                >
                    <div className={styles.lclContent}>
                        {socialsData.linkedIn && (
                            <a
                                href={socialsData.linkedIn}
                                target='_blank'
                                rel='noreferrer'
                            >
                                <FaLinkedin
                                    className={styles.landingSocial}
                                    style={{ color: theme.primary }}
                                    aria-label='LinkedIn'
                                />
                            </a>
                        )}
                        {socialsData.github && (
                            <a
                                href={socialsData.github}
                                target='_blank'
                                rel='noreferrer'
                            >
                                <FaGithub
                                    className={styles.landingSocial}
                                    style={{ color: theme.primary }}
                                    aria-label='GitHub'
                                />
                            </a>
                        )}
                        {socialsData.twitter && (
                            <a
                                href={socialsData.twitter}
                                target='_blank'
                                rel='noreferrer'
                            >
                                <FaTwitter
                                    className={styles.landingSocial}
                                    style={{ color: theme.primary }}
                                    aria-label='Twitter'
                                />
                            </a>
                        )}
                        {socialsData.facebook && (
                            <a
                                href={socialsData.facebook}
                                target='_blank'
                                rel='noreferrer'
                            >
                                <FaFacebook
                                    className={styles.landingSocial}
                                    style={{ color: theme.primary }}
                                    aria-label='facebook'
                                />
                            </a>
                        )}
                    </div>
                </div>
                <Image
                    src={headerData.image}
                    alt=''
                    width={350}
                    height={350}
                    className={styles.landingImg}
                    style={{
                        opacity: `${drawerOpen ? '0' : '1'}`,
                        borderColor: theme.primary,
                        borderRadius: '50%',
                        borderWidth: '2px',
                        borderStyle: 'solid',
                        boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)',
                    }}
                />
                <div
                    className={styles.landingContainerRight}
                    style={{ backgroundColor: theme.secondary }}
                >
                    <div
                        className={styles.lcrContent}
                        style={{ color: theme.tertiary }}
                    >
                        {/* <h6 style={{ color: theme.primary }}>{headerData.title}</h6> */}
                        <h1>{headerData.name}</h1>
                        <Typed
                            strings={[
                                'Frontend Developer',
                                'Web Developer',
                                'Mobile App Developer']}
                            typeSpeed={40}
                            backSpeed={50}
                            className={styles.typedHeader}
                            style={{ color: theme.primary, fontSize: '20px' }}
                            loop
                        />
                        <p>{headerData.desciption}</p>

                        <div className={styles.lcrButtonContainer}>
                            {headerData.resumePdf && (
                                <a
                                    href={headerData.resumePdf}
                                    download='resume'
                                    target='_blank'
                                    rel='noreferrer'
                                >
                                    <button className={classes.resumeBtn}>
                                        Download CV
                                    </button>
                                </a>
                            )}
                            <Link
                                href='/#contacts'
                            >
                                <div className={classes.contactBtn}>
                                    Contact
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
}

export default Landing;
