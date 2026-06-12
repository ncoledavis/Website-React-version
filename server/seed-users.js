import bcrypt from 'bcryptjs'
import db from './db.js'

const users = [
  { username: 'alex_morgan', email: 'alex.morgan@email.com' },
  { username: 'jordan_lee', email: 'jordan.lee@email.com' },
  { username: 'sam_patel', email: 'sam.patel@email.com' },
  { username: 'taylor_jones', email: 'taylor.jones@email.com' },
  { username: 'casey_smith', email: 'casey.smith@email.com' },
  { username: 'drew_williams', email: 'drew.williams@email.com' },
  { username: 'morgan_chen', email: 'morgan.chen@email.com' },
  { username: 'riley_brown', email: 'riley.brown@email.com' },
  { username: 'avery_garcia', email: 'avery.garcia@email.com' },
  { username: 'quinn_martinez', email: 'quinn.martinez@email.com' },
  { username: 'jamie_anderson', email: 'jamie.anderson@email.com' },
  { username: 'skyler_thomas', email: 'skyler.thomas@email.com' },
  { username: 'reese_jackson', email: 'reese.jackson@email.com' },
  { username: 'dakota_white', email: 'dakota.white@email.com' },
  { username: 'emerson_harris', email: 'emerson.harris@email.com' },
  { username: 'parker_clark', email: 'parker.clark@email.com' },
  { username: 'hayden_lewis', email: 'hayden.lewis@email.com' },
  { username: 'rowan_robinson', email: 'rowan.robinson@email.com' },
  { username: 'finley_walker', email: 'finley.walker@email.com' },
  { username: 'sage_young', email: 'sage.young@email.com' },
  { username: 'blake_allen', email: 'blake.allen@email.com' },
  { username: 'charlie_king', email: 'charlie.king@email.com' },
  { username: 'phoenix_wright', email: 'phoenix.wright@email.com' },
  { username: 'river_scott', email: 'river.scott@email.com' },
  { username: 'harper_green', email: 'harper.green@email.com' },
  { username: 'kendall_adams', email: 'kendall.adams@email.com' },
  { username: 'devyn_baker', email: 'devyn.baker@email.com' },
  { username: 'cameron_hill', email: 'cameron.hill@email.com' },
  { username: 'logan_nelson', email: 'logan.nelson@email.com' },
  { username: 'elliot_carter', email: 'elliot.carter@email.com' },
  { username: 'micah_mitchell', email: 'micah.mitchell@email.com' },
  { username: 'remy_perez', email: 'remy.perez@email.com' },
  { username: 'lennox_roberts', email: 'lennox.roberts@email.com' },
  { username: 'frankie_turner', email: 'frankie.turner@email.com' },
  { username: 'marley_phillips', email: 'marley.phillips@email.com' },
  { username: 'ainsley_campbell', email: 'ainsley.campbell@email.com' },
  { username: 'tatum_parker', email: 'tatum.parker@email.com' },
  { username: 'kai_evans', email: 'kai.evans@email.com' },
  { username: 'shiloh_edwards', email: 'shiloh.edwards@email.com' },
  { username: 'arden_collins', email: 'arden.collins@email.com' },
]

const defaultPassword = bcrypt.hashSync('Password1!', 10)

const insert = db.prepare(
  'INSERT OR IGNORE INTO users (username, email, password_hash) VALUES (?, ?, ?)'
)

const insertMany = db.transaction((users) => {
  for (const user of users) {
    insert.run(user.username, user.email, defaultPassword)
  }
})

insertMany(users)

const count = db.prepare('SELECT COUNT(*) as count FROM users').get()
console.log(`Done. ${count.count} total users in the database.`)
