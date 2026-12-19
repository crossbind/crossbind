#pragma once

#include <string>
#ifndef SWIG
#include <chrono>
#include <sqlite3.h>
#include <stdexcept>
#endif

// The SQL and result format are fixed so every batch size reads the same
// rows from the same prepared statement. No disk, locale or filesystem I/O.
class BenchQuery {
#ifndef SWIG
    sqlite3 *db = nullptr;
    sqlite3_stmt *statement = nullptr;
    int remaining = 0;
    double elapsed = 0;

    void close() {
        sqlite3_finalize(statement);
        sqlite3_close(db);
    }

    BenchQuery(const BenchQuery &) = delete;
    BenchQuery &operator=(const BenchQuery &) = delete;
#endif
public:
    BenchQuery() {
        const char *setup =
            "CREATE TABLE tasks(id INTEGER PRIMARY KEY, title TEXT NOT NULL, score INTEGER NOT NULL);"
            "WITH RECURSIVE source(i) AS (VALUES(1) UNION ALL SELECT i+1 FROM source WHERE i<10000)"
            " INSERT INTO tasks SELECT i,'Görev 🧩 ' || i,(i*17)%997 FROM source;";
        if (sqlite3_open(":memory:", &db) != SQLITE_OK ||
            sqlite3_exec(db, setup, nullptr, nullptr, nullptr) != SQLITE_OK ||
            sqlite3_prepare_v2(db, "SELECT id,title,score FROM tasks ORDER BY id LIMIT ?1",
                               -1, &statement, nullptr) != SQLITE_OK) {
            close();
            throw std::runtime_error("SQLite fixture setup failed");
        }
    }

    ~BenchQuery() { close(); }

    std::string version() const { return sqlite3_libversion(); }

    void begin(int count) {
        if (count < 1 || count > 10000) throw std::invalid_argument("invalid query count");
        if (sqlite3_reset(statement) != SQLITE_OK || sqlite3_bind_int(statement, 1, count) != SQLITE_OK)
            throw std::runtime_error("SQLite reset failed");
        remaining = count;
        elapsed = 0;
    }

    std::string read(int limit) {
        if (limit < 1 || limit > 10000 || !remaining) throw std::invalid_argument("invalid query page");
        const auto start = std::chrono::steady_clock::now();
        std::string result;
        while (limit-- > 0 && remaining > 0) {
            if (sqlite3_step(statement) != SQLITE_ROW) throw std::runtime_error("missing SQLite row");
            for (int i = 0; i < 3; ++i) {
                const auto *text = sqlite3_column_text(statement, i);
                if (!text) throw std::runtime_error("invalid SQLite value");
                result.append(reinterpret_cast<const char *>(text), sqlite3_column_bytes(statement, i));
                result.push_back(i == 2 ? '\n' : '\t');
            }
            --remaining;
        }
        if (!remaining && sqlite3_step(statement) != SQLITE_DONE) throw std::runtime_error("extra SQLite rows");
        elapsed += std::chrono::duration<double, std::micro>(std::chrono::steady_clock::now() - start).count();
        return result;
    }

    double workUs() const { return elapsed; }
};
