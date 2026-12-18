// T4: Integrate REST APIs and handle loading, errors and real-time data updates
// Exact lines extracted from App_3.js (155 lines)

/* L0401 */             if (cachedProfile) {
/* L0402 */               profile = cachedProfile;
/* L0403 */             } else {
/* L0404 */               throw networkError;
/* L0405 */             }
/* L0406 */           }
/* L0407 */ 
/* L0408 */           setStudentProfile(profile);
/* L0409 */           setStudentName(profile.name || 'Student');
/* L0410 */           setTab('Home');
/* L0411 */           setAdminTab('Overview');
/* L0412 */           setScreen('dashboard');
/* L0413 */         } catch (error) {
/* L0414 */           console.log('Profile error:', error);
/* L0415 */           Alert.alert('Profile Error', error.message);
/* L0416 */         }
/* L0417 */ 
/* L0418 */ 
/* L0419 */       } else {
/* L0420 */         setStudentProfile(null);
/* L0421 */         setStudentName('Student');
/* L0422 */ 
/* L0423 */         setTasks([]);
/* L0424 */         setAllTasks([]);
/* L0425 */         setAttendance([]);
/* L0426 */         setCompletedLessons({});
/* L0427 */         setSelectedCourse(null);
/* L0428 */         setAllInterns([]);
/* L0429 */ 
/* L0430 */         setScreen('welcome');
/* L0431 */       }
/* L0432 */     });
/* L0433 */ 
/* L0434 */     return unsubscribe;
/* L0435 */   }, []);
/* L0436 */ 
/* L0437 */   // ========================================
/* L0438 */   // STUDENT TASK LISTENER
/* L0439 */   // ========================================
/* L0440 */ 
/* L0441 */   useEffect(() => {
/* L0442 */     const user = auth.currentUser;
/* L0443 */ 
/* L0444 */     if (
/* L0445 */       !user ||
/* L0446 */       screen !== 'dashboard' ||
/* L0447 */       studentProfile?.role === 'admin'
/* L0448 */     ) {
/* L0449 */       return;
/* L0450 */     }
/* L0451 */ 
/* L0452 */     const q = query(
/* L0453 */       collection(db, 'tasks'),
/* L0454 */       where('userId', '==', user.uid)
/* L0455 */     );
/* L0456 */ 
/* L0457 */     const unsubscribe = onSnapshot(
/* L0458 */       q,
/* L0459 */       snapshot => {
/* L0460 */         const list = snapshot.docs.map(item => ({
/* L0461 */           id: item.id,
/* L0462 */           ...item.data(),
/* L0463 */         }));
/* L0464 */ 
/* L0465 */         list.sort((a, b) =>
/* L0466 */           getDateSortValue(b.createdAt) -
/* L0467 */           getDateSortValue(a.createdAt)
/* L0468 */         );
/* L0469 */ 
/* L0470 */         setTasks(list);
/* L0471 */         saveCache(CACHE_KEYS.TASKS, list);
/* L0472 */ 
/* L0473 */       },
/* L0474 */       error => console.log('Task listener:', error)
/* L0475 */     );
/* L0476 */ 
/* L0477 */     return unsubscribe;
/* L0478 */   }, [screen, studentProfile?.uid, studentProfile?.role]);
/* L0479 */ 
/* L0480 */   // ========================================
/* L0481 */   // LEARNING LISTENER
/* L0482 */   // ========================================
/* L0483 */ 
/* L0484 */   useEffect(() => {
/* L0485 */     const user = auth.currentUser;
/* L0486 */ 
/* L0487 */     if (
/* L0488 */       !user ||
/* L0489 */       screen !== 'dashboard' ||
/* L0490 */       studentProfile?.role === 'admin'
/* L0491 */     ) {
/* L0492 */       return;
/* L0493 */     }
/* L0494 */ 
/* L0495 */     const unsubscribe = onSnapshot(
/* L0496 */       doc(db, 'learningProgress', user.uid),
/* L0497 */ 
/* L0498 */       snapshot => {
/* L0499 */         if (snapshot.exists()) {
/* L0500 */           saveCache(CACHE_KEYS.LEARNING, snapshot.data().completedLessons || {});
/* L0501 */ 
/* L0502 */           setCompletedLessons(
/* L0503 */             snapshot.data().completedLessons || {}
/* L0504 */             
/* L0505 */           );
/* L0506 */         } else {
/* L0507 */           setCompletedLessons({});
/* L0508 */         }
/* L0509 */       },
/* L0510 */ 
/* L0511 */       error => {
/* L0512 */         console.log('Learning listener:', error);
/* L0513 */         Alert.alert('Learning Error', error.message);
/* L0514 */       }
/* L0515 */     );
/* L0516 */ 
/* L0517 */     return unsubscribe;
/* L0518 */   }, [screen, studentProfile?.uid, studentProfile?.role]);
/* L0519 */ 
/* L0520 */   // ========================================
/* L0521 */   // ATTENDANCE LISTENER
/* L0522 */   // ========================================
/* L0523 */ 
/* L0524 */   useEffect(() => {
/* L0525 */     const user = auth.currentUser;
/* L0526 */ 
/* L0527 */     if (
/* L0528 */       !user ||
/* L0529 */       screen !== 'dashboard' ||
/* L0530 */       studentProfile?.role === 'admin'
/* L0531 */     ) {
/* L0532 */       return;
/* L0533 */     }
/* L0534 */ 
/* L0535 */     const q = query(
/* L0536 */       collection(db, 'attendance'),
/* L0537 */       where('userId', '==', user.uid)
/* L0538 */     );
/* L0539 */ 
/* L0540 */     const unsubscribe = onSnapshot(
/* L0541 */       q,
/* L0542 */       snapshot => {
/* L0543 */         const list = snapshot.docs.map(item => ({
/* L0544 */           id: item.id,
/* L0545 */           ...item.data(),
/* L0546 */         }));
/* L0547 */ 
/* L0548 */         list.sort((a, b) =>
/* L0549 */           getDateSortValue(b.date) -
/* L0550 */           getDateSortValue(a.date)
/* L0551 */         );
/* L0552 */ 
/* L0553 */         setAttendance(list);
/* L0554 */         saveCache(CACHE_KEYS.ATTENDANCE, list);
/* L0555 */ 
