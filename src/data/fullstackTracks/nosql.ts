import type { FullStackTrack } from "../fullstackTrackTypes";
import { enrichSectionsInterview } from "../interviewContent/enrichInterviewTheory";

export const nosqlTrack: FullStackTrack = {
  layoutTitle: "NoSQL & distributed databases",
  layoutSubtitle: "CAP/PACELC, DynamoDB Single-Table Design, MongoDB, Cassandra, and Redis data models",
  accent: "teal",
  defaultSectionId: "models",
  sections: enrichSectionsInterview([
    {
      id: "models",
      title: "Distributed theorems & data models",
      icon: "🍃",
      heroTitle: "🍃 CAP, PACELC, DynamoDB & NoSQL models",
      heroSubtitle: "Document, Key-Value, Wide-Column, Graph, and Single-Table design",
      heroGradient: "from-teal-600 to-emerald-700",
      concepts: [
        {
          id: "1",
          number: 1,
          title: "CAP Theorem vs PACELC Theorem",
          priority: "🔥",
          theory: {
            what: "CAP states that in the presence of a network Partition (P), a distributed system must choose between Consistency (C - all nodes see the same data simultaneously) and Availability (A - every non-failing node returns a response). PACELC extends CAP: if Partition (P), choose Availability (A) or Consistency (C); Else (E), choose Latency (L) or Consistency (C).",
            why: "No database is simply 'fast and consistent'. PACELC explains why systems like DynamoDB and MongoDB trade latency for consistency even when there is no network partition.",
            how: "Configure Quorum reads and writes: N = replica factor, W = write quorum, R = read quorum. When W + R > N, strong consistency is guaranteed (Overlap Quorum).",
            keyPoints: [
              "CP Systems (HBase, MongoDB primary, ZooKeeper): sacrifices availability during partition to prevent split-brain",
              "AP Systems (Cassandra, DynamoDB, CouchDB): returns potentially stale data during partition to stay available",
              "PACELC: DynamoDB is PA/EL (favors Latency in normal operations; Availability during partitions)",
            ],
            interviewQuestions: [
              {
                question: "What is the PACELC theorem and how does it extend CAP?",
                answer: "CAP only describes system behavior during rare network partitions. PACELC adds what happens during normal operations (Else): systems must trade off between Latency (L) and Consistency (C). For example, Cassandra chooses PC/EC or PA/EL depending on quorum consistency settings.",
              },
            ],
          },
          codeExample: {
            title: "Configuring Quorum Consistency (Cassandra / DynamoDB)",
            code: `/*
Quorum Formula for Strong Consistency: (W + R > N)
Example with Replication Factor N = 3:
- Write Quorum (W) = 2 (Local Quorum)
- Read Quorum (R) = 2 (Local Quorum)
Because W + R (4) > N (3), at least 1 replica is guaranteed to have the latest write.
*/`,
          },
        },
        {
          id: "2",
          number: 2,
          title: "DynamoDB Single-Table Design",
          priority: "🔥",
          theory: {
            what: "DynamoDB Single-Table Design models multiple distinct entity types (Users, Orders, Products, Comments) inside a single DynamoDB table using generic Partition Keys (PK) and Sort Keys (SK). Global Secondary Indexes (GSIs) enable diverse query patterns without relational joins.",
            why: "Joining multiple tables at massive scale is computationally prohibitive. Pre-joining and colocating related items into single item collections allows fetching parent and child records in a single sub-10ms query.",
            how: "Use hierarchical prefixes: PK = 'USER#101', SK = 'METADATA' (user profile) and SK = 'ORDER#2026-09-01' (orders belonging to that user). Query WHERE PK = 'USER#101' fetches the user and all their orders in one call.",
            keyPoints: [
              "Query (fast O(1) partition lookup) vs Scan (anti-pattern full table scan across all nodes)",
              "Item Collections: items sharing the exact same PK are stored together on the same physical storage partition",
              "Sparse Indexes: GSIs only index items containing the index attribute, saving huge costs",
            ],
            interviewQuestions: [
              {
                question: "Why is Single-Table Design preferred in DynamoDB over multi-table relational modeling?",
                answer: "DynamoDB has no relational JOIN operation. In a multi-table model, fetching a user and their 10 orders requires 11 network roundtrips. Single-table design groups related entities into the same partition, fetching all necessary data in a single, predictable O(1) query.",
              },
            ],
          },
          codeExample: {
            title: "DynamoDB Single-Table Item Collection Query",
            code: `import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, QueryCommand } from "@aws-sdk/lib-dynamodb";

const docClient = DynamoDBDocumentClient.from(new DynamoDBClient({}));

// Fetch User Profile AND all recent orders in a SINGLE Query operation
export async function getUserAndOrders(userId: string) {
  const command = new QueryCommand({
    TableName: "ECommerceTable",
    KeyConditionExpression: "PK = :pk AND SK BEGINS_WITH(:skPrefix)",
    ExpressionAttributeValues: {
      ":pk": \`USER#\${userId}\`,
      ":skPrefix": "ORDER#", // Or omit SK condition to get user profile + orders
    },
  });

  const response = await docClient.send(command);
  return response.Items;
}`,
          },
        },
        {
          id: "3",
          number: 3,
          title: "MongoDB Modeling & Aggregation Pipeline",
          theory: {
            what: "MongoDB stores schema-flexible BSON documents in collections. Data modeling balances Embedding (denormalization for 1-to-few, fast single-document reads) vs Referencing (normalization for 1-to-many/many-to-many, using $lookup for joins).",
            why: "The 16MB document size limit and unbounded array growth anti-pattern require structured modeling.",
            how: "Construct Multi-stage Aggregation Pipelines ($match -> $project -> $unwind -> $group -> $lookup -> $sort) processed sequentially inside the database engine.",
            keyPoints: [
              "Unbounded Arrays Anti-Pattern: Never embed continuously growing lists (e.g. log entries or comments) inside a single document",
              "Compound Indexes: Index prefix rule (Equality, Sort, Range - ESR rule)",
              "Change Streams: Real-time change data capture (CDC) streaming DB events to consumers",
            ],
            interviewQuestions: [
              {
                question: "When would you choose MongoDB (e.g. Atlas) over PostgreSQL?",
                answer:
                  "MongoDB fits flexible/evolving document schemas, horizontal sharding for write-heavy workloads, and nested embed patterns (1-to-few) without heavy joins. Choose PostgreSQL when you need strong relational integrity, complex JOINs/reporting, ACID across multiple entities, and mature SQL tooling. Many systems use both: Postgres for transactions, Mongo for catalogs/events—justify with access patterns, not hype.",
              },
              {
                question: "What is the ESR (Equality, Sort, Range) rule for MongoDB indexing?",
                answer: "When creating compound indexes to support queries with filters and sorting: place Equality fields first, followed by Sort fields, and finally Range filter fields (e.g., { status: 1, created_at: -1, price: 1 }).",
              },
            ],
          },
          codeExample: {
            title: "MongoDB Aggregation Pipeline with $lookup and $group",
            code: `// Aggregate total revenue per customer category
db.orders.aggregate([
  // 1. Filter completed orders (Equality)
  { $match: { status: "completed", createdAt: { $gte: ISODate("2026-01-01") } } },

  // 2. Join with users collection
  {
    $lookup: {
      from: "users",
      localField: "userId",
      foreignField: "_id",
      as: "customer"
    }
  },
  { $unwind: "$customer" },

  // 3. Group by customer segment and calculate sums
  {
    $group: {
      _id: "$customer.tier",
      totalRevenue: { $sum: "$totalAmount" },
      orderCount: { $sum: 1 }
    }
  },

  // 4. Sort descending
  { $sort: { totalRevenue: -1 } }
]);`,
          },
        },
        {
          id: "4",
          number: 4,
          title: "Wide-Column stores (Cassandra) & Sharding",
          theory: {
            what: "Wide-Column stores (Apache Cassandra, ScyllaDB) use a Masterless Peer-to-Peer architecture with Consistent Hashing ring topology and LSM-Tree (Log-Structured Merge-tree) write engines for massive write throughput.",
            why: "Ideal for massive write-heavy time-series, IoT telemetry, and global multi-region deployments with zero single point of failure.",
            how: "Partition Key determines which node in the token ring stores the row; Clustering Key dictates physical on-disk sort order within the partition SSTable files.",
            keyPoints: [
              "LSM Trees (Log-Structured Merge-tree): Append-only Memtable + CommitLog -> flushed to immutable SSTables (extremely fast sequential writes)",
              "Tombstones: Deletes write a tombstone marker; requires periodic compaction",
              "Hotspotting: Occurs when poor partition keys send all traffic to a single node",
            ],
            interviewQuestions: [
              {
                question: "Why are writes in Cassandra/LSM-Tree databases significantly faster than B-Tree relational databases?",
                answer: "B-Tree databases perform random disk I/O to update in-place pages. Cassandra writes sequentially to an append-only commit log and in-memory Memtable, deferring disk writes to asynchronous background SSTable flushes and compactions.",
              },
            ],
          },
          codeExample: {
            title: "Cassandra CQL Table with Composite Partition & Clustering Keys",
            code: `CREATE TABLE sensor_readings (
  sensor_id UUID,
  reading_date DATE,
  recorded_at TIMESTAMP,
  temperature DOUBLE,
  humidity DOUBLE,
  -- Partition Key: (sensor_id, reading_date) -> distributed across nodes
  -- Clustering Key: (recorded_at DESC) -> sorted on-disk per partition
  PRIMARY KEY ((sensor_id, reading_date), recorded_at)
) WITH CLUSTERING ORDER BY (recorded_at DESC);`,
          },
        },
        {
          id: "5",
          number: 5,
          title: "MongoDB Atlas & connection strings",
          priority: "🔥",
          theory: {
            what: "MongoDB Atlas hosts managed clusters with replica sets, backups, and IP allowlists. Apps connect via `mongodb+srv://` URI with credentials in secrets, not git.",
            why: "On your resume—explain dev vs prod cluster, TLS, and read preference.",
            how: "Spring Data MongoDB: `spring.data.mongodb.uri=${MONGODB_URI}`; Node: Mongoose `connect(process.env.MONGODB_URI)`.",
            keyPoints: [
              "Replica set gives failover—drivers retry reads",
              "Use least-privilege DB user per service",
              "Index design still required in Atlas",
            ],
            interviewQuestions: [
              {
                question: "How do you connect a Spring Boot app to MongoDB Atlas?",
                answer:
                  "Store full SRV URI in env/secret, enable TLS (default on Atlas), set `spring.data.mongodb.uri`, whitelist deploy IPs or use VPC peering for prod, and validate indexes on staging before load.",
              },
            ],
          },
          codeExample: {
            title: "mongosh Atlas + Spring uri",
            code: `mongosh "mongodb+srv://cluster0.xxxxx.mongodb.net/hrms" --username appuser

# application.yml
spring.data.mongodb.uri: \${MONGODB_URI}`,
          },
        },
        {
          id: "6",
          number: 6,
          title: "Schema validation & document modeling",
          theory: {
            what: "MongoDB JSON Schema validation enforces required fields and types at insert/update. Modeling balances embed vs reference like normalized vs denormalized SQL.",
            why: "Cyan Gold / catalog projects use documents—interviewers ask when embedding breaks document size limits.",
            how: "Embed 1-few children accessed together; reference with manual `$lookup` when unbounded arrays (comments, audit).",
            keyPoints: [
              "16MB document limit caps embedding",
              "Atomic updates per document—no multi-doc ACID without transactions",
              "Validator rules live on collection",
            ],
            interviewQuestions: [
              {
                question: "When would you reference instead of embed in MongoDB?",
                answer:
                  "When child collection grows without bound (messages, events), when same child is shared across parents, or when independent update frequency would cause write amplification on huge parent docs.",
              },
            ],
          },
          codeExample: {
            title: "Collection validator sketch",
            code: `db.createCollection("products", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["sku", "priceCents"],
      properties: {
        sku: { bsonType: "string" },
        priceCents: { bsonType: "int", minimum: 0 }
      }
    }
  }
});`,
          },
        },
        {
          id: "7",
          number: 7,
          title: "Multi-document transactions",
          theory: {
            what: "MongoDB 4+ supports multi-document ACID transactions on replica sets (start session, `startTransaction`, commit/abort) similar to SQL BEGIN/COMMIT.",
            why: "Ledger or inventory moves may need all-or-nothing writes across collections—know cost vs SQL.",
            how: "Prefer single-document atomic updates when possible; use transactions for rare cross-collection invariants.",
            keyPoints: [
              "Transactions add latency and oplog pressure",
              "Not a replacement for relational ledgers at huge scale",
              "Always set write concern majority for commits",
            ],
            interviewQuestions: [
              {
                question: "Would you use MongoDB transactions for a financial ledger?",
                answer:
                  "For moderate volume, yes with careful schema and transactions; at high throughput strict ledger invariants often favor PostgreSQL. Mention idempotency keys and reconciliation jobs either way.",
              },
            ],
          },
          codeExample: {
            title: "Node transaction sketch",
            code: `const session = client.startSession();
try {
  await session.withTransaction(async () => {
    await accounts.updateOne({ _id: from }, { $inc: { balance: -amount } }, { session });
    await accounts.updateOne({ _id: to }, { $inc: { balance: amount } }, { session });
  });
} finally {
  await session.endSession();
}`,
          },
        },
        {
          id: "8",
          number: 8,
          title: "When NOT to use Mongo for core ledgers",
          priority: "🔥",
          theory: {
            what: "Relational engines excel at multi-table constraints, joins, and mature reporting. Mongo fits flexible catalog/content, event logs with schema drift, and rapid iteration.",
            why: "Shows judgment—not ‘Mongo for everything’ because resume lists it.",
            how: "Choose SQL when invariants span tables, heavy reporting, or strict ACID across rows is default path.",
            keyPoints: [
              "Polyglot persistence: SQL system of record + Mongo cache/view",
              "Change streams for sync to analytics",
              "Migration story: export → transform → SQL when product matures",
            ],
            interviewQuestions: [
              {
                question: "Your resume has MongoDB and PostgreSQL—how do you split data?",
                answer:
                  "PostgreSQL for accounts, orders, payroll-style relational data with FK integrity; Mongo for product catalog, CMS-like content, or high-write telemetry where schema evolves—never duplicate source of truth without sync plan.",
              },
            ],
          },
          codeExample: {
            title: "Decision checklist",
            code: `SQL: joins, FK, reports, money invariants
Mongo: nested docs, flexible attrs, horizontal shard read patterns
Both: index + pool + backups + observability`,
          },
        },
      ],
    },
  ], "nosql"),
};
