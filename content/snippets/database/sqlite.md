The in-memory or file-based SQLite database is a great fit if you just want to test drive Snoty or install a minimum viable instance. Crucially, since SQLite is an in-process database, there are a few things to know:

1. **Do not use SQLite in Production!**  
Although it *should* be stable, it is not tested as well as the other database options.  
Furthermore, the database wasn't built with frequent and concurrent writes in mind, which Snoty by nature is prone to do.  
It is not as resilient as the other options and may fail randomly (an unfortunate tradeoff shared by many applications in the self-hosting space).
2. **If you do, run regular backups!**  
Thankfully, backing up the database couldn't be easier. Ensure Snoty is stopped cleanly, copy the `.db` file somewhere safe, and start Snoty again.
If you do want to run an instance using SQLite for longer periods of time, this is integral to prevent losing your precious work to power outages and similar disasters.
3. **It does not support high availability**  
Naturally, due to the lack of an external DB service, only one instance may write to the database file at once. Therefore, it is important to only ever have one running Snoty instance (no rolling updates let alone high availability!)

When you're ready to deploy a permanent instance, it is **highly** recommended to use one of the two well-supported databases, being MongoDB and PostgreSQL. Using container runtimes, this [can be as trivial as adding a few lines of YAML to your `docker-compose.yml`](/administration/deployment/docker#postgresql), but it can save you a heap of trouble.
