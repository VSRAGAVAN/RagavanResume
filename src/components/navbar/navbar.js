import Drawer from '@material-ui/core/Drawer';
import { makeStyles } from '@material-ui/core/styles';
import React, { useContext, useState } from 'react';
import { AiOutlineCloseCircle } from 'react-icons/ai';
import { BsFillMoonFill, BsFillSunFill } from 'react-icons/bs';
import { FaFolderOpen, FaUser } from 'react-icons/fa';
import { HiDocumentText } from 'react-icons/hi';
import { IoHomeSharp, IoMenuSharp } from 'react-icons/io5';
import { MdPhone } from 'react-icons/md';
import Fade from 'react-reveal/Fade';
import { ThemeContext } from '../../contexts/theme-context';
import { headerData } from '../../data/header-data';
import styles from '../../styles/navbar.module.css';
import Link from '../link';

const useStyles = makeStyles((t) => ({
    navMenu: {
        fontSize: '2.5rem',
        color: props => props.theme.tertiary,
        cursor: 'pointer',
        transform: 'translateY(3px)',
        transition: 'color 0.3s',
        '&:hover': {
            color: props => props.theme.primary,
        },
        [t.breakpoints.down('sm')]: {
            fontSize: '2.5rem',
        },
        [t.breakpoints.down('xs')]: {
            fontSize: '2rem',
        },
    },
    MuiDrawer: {
        padding: '0em 1.8em',
        width: '14em',
        fontFamily: 'var(--primaryFont)',
        fontStyle: ' normal',
        fontWeight: ' normal',
        fontSize: ' 24px',
        background: props => props.theme.secondary,
        overflow: 'hidden',
        borderTopRightRadius: '40px',
        borderBottomRightRadius: '40px',
        [t.breakpoints.down('sm')]: {
            width: '12em',
        },
    },
    closebtnIcon: {
        fontSize: '2rem',
        fontWeight: 'bold',
        cursor: 'pointer',
        color: props => props.theme.primary,
        position: 'absolute',
        right: 40,
        top: 40,
        transition: 'color 0.2s',
        '&:hover': {
            color: props => props.theme.tertiary,
        },
        [t.breakpoints.down('sm')]: {
            right: 20,
            top: 20,
        },
    },
    drawerItem: {
        margin: '2rem auto',
        borderRadius: '78.8418px',
        background: props => props.theme.secondary,
        color: props => props.theme.primary,
        width: '85%',
        height: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        padding: '0 30px',
        boxSizing: 'border-box',
        border: '2px solid',
        borderColor: props => props.theme.primary,
        transition: 'background-color 0.2s, color 0.2s',
        '&:hover': {
            background: props => props.theme.primary,
            color: props => props.theme.secondary,
        },
        [t.breakpoints.down('sm')]: {
            width: '100%',
            padding: '0 25px',
            height: '55px',
        },
    },
    drawerLinks: {
        fontFamily: 'var(--primaryFont)',
        width: '50%',
        fontSize: '1.3rem',
        fontWeight: 600,
        [t.breakpoints.down('sm')]: {
            fontSize: '1.125rem',
        },
    },
    drawerIcon: {
        fontSize: '1.6rem',
        [t.breakpoints.down('sm')]: {
            fontSize: '1.385rem',
        },
    },
}));



function Navbar() {
    const { theme, setHandleDrawer, changeTheme, isDark } = useContext(ThemeContext);
    const [open, setOpen] = useState(false);

    const handleDrawerOpen = () => {
        setOpen(true);
        setHandleDrawer();
    };

    const handleDrawerClose = () => {
        setOpen(false);
        setHandleDrawer();
    };

    const classes = useStyles({ theme });

    const shortname = (name) => {
        if (name.length > 12) {
            return name.split(' ')[0];
        } else {
            return name;
        }
    };

    return (
        <div className={styles.navbar}>
            <div className={styles.navbarContainer}>
                <h1 style={{ color: theme.primary }}>
                    {shortname(headerData.name)}
                </h1>

                <IoMenuSharp
                    className={classes.navMenu}
                    onClick={handleDrawerOpen}
                    aria-label='Menu'
                />
            </div>
            <Drawer
                variant='temporary'
                onClose={(event, reason) => {
                    if (reason !== 'backdropClick') {
                        handleDrawerClose();
                    } else if (reason !== 'escapeKeyDown') {
                        handleDrawerClose();
                    }
                }}
                anchor='left'
                open={open}
                className={styles.drawer}
                classes={{ paper: classes.MuiDrawer }}
                disableScrollLock={true}
            >
                <div className="div-closebtn">
                    <AiOutlineCloseCircle
                        onClick={handleDrawerClose}
                        onKeyDown={(e) => {
                            if (e.key === ' ' || e.key === 'Enter') {
                                e.preventDefault();
                                handleDrawerClose();
                            }
                        }}
                        className={classes.closebtnIcon}
                        role='button'
                        tabIndex='0'
                        aria-label='Close'
                    />
                </div>
                <br />

                <div onClick={handleDrawerClose}>
                    <div className={styles.navLinkContainer}>
                        <Fade left>
                            <Link
                                href='/'
                            >
                                <div className={classes.drawerItem}>
                                    <IoHomeSharp
                                        className={classes.drawerIcon}
                                    />
                                    <span className={classes.drawerLinks}>
                                        Home
                                    </span>
                                </div>
                            </Link>
                        </Fade>

                        <Fade left>
                            <Link
                                href='/#about'
                            >
                                <div className={classes.drawerItem}>
                                    <FaUser className={classes.drawerIcon} />
                                    <span className={classes.drawerLinks}>
                                        About
                                    </span>
                                </div>
                            </Link>
                        </Fade>

                        {/* <Fade left>
                            <Link
                                href='/#resume'
                            >
                                <div className={classes.drawerItem}>
                                    <HiDocumentText
                                        className={classes.drawerIcon}
                                    />
                                    <span className={classes.drawerLinks}>
                                        Resume
                                    </span>
                                </div>
                            </Link>
                        </Fade> */}

                        <Fade left>
                            <div className={classes.drawerItem} onClick={changeTheme}>
                                {isDark ?
                                    <BsFillSunFill className={classes.drawerIcon} />
                                    :
                                    <BsFillMoonFill className={classes.drawerIcon} />
                                }
                                <span className={classes.drawerLinks}>
                                    {
                                        isDark ? "Light" : "Dark"
                                    }
                                </span>
                            </div>
                        </Fade>

                        <Fade left>
                            <Link
                                href='/#blog'
                            >
                                <div className={classes.drawerItem}>
                                    <FaFolderOpen
                                        className={classes.drawerIcon}
                                    />
                                    <span className={classes.drawerLinks}>
                                        Blog
                                    </span>
                                </div>
                            </Link>
                        </Fade>

                        <Fade left>
                            <Link
                                href='/#contacts'
                            >
                                <div className={classes.drawerItem}>
                                    <MdPhone className={classes.drawerIcon} />
                                    <span className={classes.drawerLinks}>
                                        Contact
                                    </span>
                                </div>
                            </Link>
                        </Fade>
                    </div>
                </div>
            </Drawer>
        </div>
    );
}

export default Navbar;
